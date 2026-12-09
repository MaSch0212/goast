import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { Factory, OpenApiGenerator } from '@goast/core';

import { TypeScriptModelsGenerator } from '../../models/models-generator.ts';
import { TypeScriptEasyNetworkStubsGenerator } from './easy-network-stubs-generator.ts';
import { DefaultTypeScriptEasyNetworkStubGenerator } from './easy-network-stub-generator.ts';
import type {
  TypeScriptEasyNetworkStubGeneratorContext,
  TypeScriptEasyNetworkStubGeneratorOutput,
  TypeScriptEasyNetworkStubsGeneratorConfig,
} from './models.ts';

const spec = `
openapi: 3.0.0
info: { title: Test, version: 1.0.0 }
paths:
  /pets/{id}:
    get:
      operationId: getPet
      tags: [Pets]
      parameters:
        - { name: id, in: path, required: true, schema: { type: string } }
      responses:
        '200':
          description: Ok.
          content:
            application/json: { schema: { $ref: '#/components/schemas/Pet' } }
  /pets:
    post:
      operationId: createPet
      tags: [Pets]
      requestBody:
        required: true
        content:
          application/json: { schema: { $ref: '#/components/schemas/Pet' } }
      responses:
        '204': { description: Created. }
  /ping:
    get:
      operationId: ping
      tags: [Pets, Status]
      responses:
        '204': { description: Ok. }
  /health:
    get:
      operationId: getHealth
      tags: [Status]
      responses:
        '200':
          description: Ok.
          content:
            application/json: { schema: { $ref: '#/components/schemas/Health' } }
components:
  schemas:
    Pet:
      type: object
      properties:
        name: { type: string }
    Health:
      type: object
      properties:
        ok: { type: boolean }
`;

let workDir: string;
let specFile: string;

/** Collapses whitespace so assertions do not depend on line wrapping. Keeps line breaks of import lines. */
function flatten(text: string): string {
  return text
    .replace(/\(\s+/g, '(')
    .replace(/,?\s+\)/g, ')')
    .replace(/\{\s+/g, '{ ')
    .replace(/,?\s+\}/g, ' }')
    .replace(/,\s*\n\s*/g, ', ')
    .replace(/[ \t]+/g, ' ');
}

async function generate(
  config: Partial<TypeScriptEasyNetworkStubsGeneratorConfig>,
): Promise<{ outputDir: string; read: (...path: string[]) => string | undefined }> {
  const outputDir = mkdtempSync(join(workDir, 'out-'));
  await new OpenApiGenerator({ outputDir })
    .useType(TypeScriptModelsGenerator, {} as never)
    .useType(TypeScriptEasyNetworkStubsGenerator, config as never)
    .parseAndGenerate(specFile);
  return {
    outputDir,
    read: (...path) => {
      const file = join(outputDir, ...path);
      return existsSync(file) ? flatten(readFileSync(file, 'utf8')) : undefined;
    },
  };
}

type Handler = { method: string; route: string; callback: (request: unknown) => Promise<unknown> };

function fakeStub() {
  const handlers: Handler[] = [];
  const register = (method: string, route: string, callback: Handler['callback']) => {
    handlers.push({ method, route, callback });
    return { unregister: () => {} };
  };
  return {
    handlers,
    stub: { stub: register, stub2: () => register, unregisterAll: () => handlers.splice(0) },
    async send(method: string, route: string, request: unknown): Promise<unknown> {
      const handler = handlers.find((x) => x.method === method && x.route === route)!;
      return handler.callback(request).catch((error: unknown) => error);
    },
  };
}

beforeAll(() => {
  workDir = mkdtempSync(join(tmpdir(), 'goast-stub-style-'));
  specFile = join(workDir, 'spec.yml');
  writeFileSync(specFile, spec);
  vi.spyOn(console, 'log').mockImplementation(() => {});
});

afterAll(() => {
  vi.restoreAllMocks();
  rmSync(workDir, { recursive: true, force: true });
});

describe('stubStyle', () => {
  describe("'classes' (default)", () => {
    it('generates no stub functions', async () => {
      const { read } = await generate({});
      expect(read('stubs', 'pets', 'get-pet.stubs.ts')).toBeUndefined();
      expect(read('stubs', 'pets.stubs.ts')).toContain('this._getPetRequests.push(request);');
    });
  });

  describe("'functions-and-classes'", () => {
    it('generates stub, requests and clear functions per operation that take the stub wrapper', async () => {
      const { read } = await generate({ stubStyle: 'functions-and-classes' });
      const file = read('stubs', 'pets', 'get-pet.stubs.ts')!;
      expect(file).toMatch(
        /export function stubGetPet\(stub: EasyNetworkStubWrapper, response: [^)]*\): StubHandle \{/,
      );
      expect(file).toContain('export function getPetRequests(stub: EasyNetworkStubWrapper)');
      expect(file).toContain('export function clearGetPetRequests(stub: EasyNetworkStubWrapper): void');
    });

    it('imports only the model files the operation uses', async () => {
      const { read } = await generate({ stubStyle: 'functions-and-classes' });
      const imports = read('stubs', 'pets', 'create-pet.stubs.ts')!
        .split('\n')
        .filter((x) => x.startsWith('import'));
      expect(imports).toContain("import type { Pet } from '../../models/pet';");
      expect(imports.filter((x) => /health|pets\.stubs|get-pet|'\.\.\/\.\.\/models'/.test(x))).toEqual([]);
    });

    it('generates an operation with several tags once, under its first tag', async () => {
      const { read } = await generate({ stubStyle: 'functions-and-classes' });
      expect(read('stubs', 'pets', 'ping.stubs.ts')).toBeDefined();
      expect(read('stubs', 'status', 'ping.stubs.ts')).toBeUndefined();
      expect(read('stubs.ts')!.match(/export \{ [^}]*\bstubPing\b/g)).toHaveLength(1);
    });

    it('keeps the stub classes as deprecated wrappers that delegate to the functions', async () => {
      const { read } = await generate({ stubStyle: 'functions-and-classes' });
      const file = read('stubs', 'pets.stubs.ts')!;
      expect(file).toContain('@deprecated');
      expect(file).toContain('export class PetsStubs extends EasyNetworkStubBase');
      expect(file).toContain('stubGetPet(this.stubWrapper, response);');
      expect(file).toContain('return getPetRequests(this.stubWrapper);');
      expect(file).toContain('clearGetPetRequests(this.stubWrapper);');
    });

    it('exports the functions and the stub wrapper from the stubs index', async () => {
      const { read } = await generate({ stubStyle: 'functions-and-classes' });
      const index = read('stubs.ts')!;
      expect(index).toContain(
        "export { clearGetPetRequests, getPetRequests, stubGetPet } from './stubs/pets/get-pet.stubs';",
      );
      expect(index).toContain(
        "export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';",
      );
      expect(index).toContain("export { PetsStubs } from './stubs/pets.stubs';");
      expect(index).toContain('export class ApiStubs');
    });

    it('records, filters and clears the requests of one operation', async () => {
      const { outputDir } = await generate({ stubStyle: 'functions-and-classes' });
      const utils = await import(join(outputDir, 'utils', 'easy-network-stub.utils.ts'));
      const getPet = await import(join(outputDir, 'stubs', 'pets', 'get-pet.stubs.ts'));
      const createPet = await import(join(outputDir, 'stubs', 'pets', 'create-pet.stubs.ts'));
      const fake = fakeStub();
      const wrapper = new utils.EasyNetworkStubWrapper(fake.stub, { rememberRequests: true });

      getPet.stubGetPet(wrapper, (respondWith: (s: number, c: unknown) => unknown) => respondWith(200, { name: 'a' }));
      createPet.stubCreatePet(wrapper, (respondWith: (s: number) => unknown) => respondWith(204));
      const response = await fake.send('GET', 'pets/{id:string}', { params: { id: '1' } });
      await fake.send('POST', 'pets', { body: { name: 'b' } });

      expect(response).toEqual({ statusCode: 200, content: { name: 'a' } });
      expect(getPet.getPetRequests(wrapper)).toEqual([{ params: { id: '1' } }]);
      expect(createPet.createPetRequests(wrapper)).toEqual([{ body: { name: 'b' } }]);

      getPet.clearGetPetRequests(wrapper);

      expect(getPet.getPetRequests(wrapper)).toEqual([]);
      expect(createPet.createPetRequests(wrapper)).toHaveLength(1);
    });

    it('resets only the requests of its own operations from a wrapper class', async () => {
      const { outputDir } = await generate({ stubStyle: 'functions-and-classes' });
      const utils = await import(join(outputDir, 'utils', 'easy-network-stub.utils.ts'));
      const pets = await import(join(outputDir, 'stubs', 'pets.stubs.ts'));
      const health = await import(join(outputDir, 'stubs', 'status', 'get-health.stubs.ts'));
      const fake = fakeStub();
      const wrapper = new utils.EasyNetworkStubWrapper(fake.stub, { rememberRequests: true });
      const petsStubs = new pets.PetsStubs(wrapper);

      petsStubs.stubGetPet((respondWith: (s: number, c: unknown) => unknown) => respondWith(200, {}));
      health.stubGetHealth(wrapper, (respondWith: (s: number, c: unknown) => unknown) => respondWith(200, {}));
      await fake.send('GET', 'pets/{id:string}', { params: { id: '1' } });
      await fake.send('GET', 'health', {});

      expect(petsStubs.getPetRequests).toHaveLength(1);
      petsStubs.reset();

      expect(petsStubs.getPetRequests).toEqual([]);
      expect(health.getHealthRequests(wrapper)).toHaveLength(1);
      expect(fake.handlers).toHaveLength(2);
    });
  });

  it('tolerates a stub generator that returns no operations', async () => {
    class LegacyGenerator extends DefaultTypeScriptEasyNetworkStubGenerator {
      public override generate(ctx: TypeScriptEasyNetworkStubGeneratorContext) {
        const { operations: _, ...rest } = super.generate(ctx) as TypeScriptEasyNetworkStubGeneratorOutput;
        return rest;
      }
    }
    const outputDir = mkdtempSync(join(workDir, 'out-'));
    await new OpenApiGenerator({ outputDir })
      .useType(TypeScriptModelsGenerator, {} as never)
      .useValue(new TypeScriptEasyNetworkStubsGenerator(Factory.fromValue(new LegacyGenerator())), {} as never)
      .parseAndGenerate(specFile);
    expect(readFileSync(join(outputDir, 'stubs.ts'), 'utf8')).toContain(
      "export { PetsStubs } from './stubs/pets.stubs';",
    );
  });

  describe("'functions'", () => {
    it('generates functions and no stub classes', async () => {
      const { read } = await generate({ stubStyle: 'functions' });
      expect(read('stubs', 'pets', 'get-pet.stubs.ts')).toBeDefined();
      expect(read('stubs', 'pets.stubs.ts')).toBeUndefined();
      const index = read('stubs.ts')!;
      expect(index).not.toMatch(/class|PetsStubs|createStandaloneEasyNetworkStubGroup/);
      expect(index).toContain("export { EasyNetworkStubWrapper } from './utils/easy-network-stub.utils';");
      expect(index).toContain(
        "export { clearGetPetRequests, getPetRequests, stubGetPet } from './stubs/pets/get-pet.stubs';",
      );
    });
  });
});
