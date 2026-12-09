import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { type ApiEndpoint, Factory, OpenApiGenerator } from '@goast/core';

import { TypeScriptModelsGenerator } from '../../models/models-generator.ts';
import { DefaultTypeScriptAngularServiceGenerator } from './angular-service-generator.ts';
import { TypeScriptAngularServicesGenerator } from './angular-services-generator.ts';
import type {
  TypeScriptAngularServiceGeneratorContext,
  TypeScriptAngularServiceGeneratorOutput,
  TypeScriptAngularServicesGeneratorConfig,
} from './models.ts';

const spec = `
openapi: 3.0.0
info: { title: Test, version: 1.0.0 }
servers:
  - url: https://api.example.com/v1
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
    get:
      operationId: listPets
      tags: [Pets]
      parameters:
        - { name: limit, in: query, schema: { type: integer } }
      responses:
        '200':
          description: Ok.
          content:
            application/json: { schema: { type: array, items: { $ref: '#/components/schemas/Pet' } } }
  /ping:
    get:
      operationId: ping
      tags: [Pets, Status]
      responses:
        '204': { description: Ok. }
  /pets/{id}/notes:
    delete:
      operationId: delete
      tags: [Pets]
      parameters:
        - { name: id, in: path, required: true, schema: { type: string } }
      responses:
        '204': { description: Deleted. }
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

let workDir: string;
let specFile: string;

async function generate(
  config: Partial<TypeScriptAngularServicesGeneratorConfig>,
  serviceGenerator?: DefaultTypeScriptAngularServiceGenerator,
): Promise<(...path: string[]) => string | undefined> {
  const outputDir = mkdtempSync(join(workDir, 'out-'));
  await new OpenApiGenerator({ outputDir })
    .useType(TypeScriptModelsGenerator, {} as never)
    .useValue(
      new TypeScriptAngularServicesGenerator(serviceGenerator ? Factory.fromValue(serviceGenerator) : undefined),
      config as never,
    )
    .parseAndGenerate(specFile);
  return (...path) => {
    const file = join(outputDir, ...path);
    return existsSync(file) ? flatten(readFileSync(file, 'utf8')) : undefined;
  };
}

beforeAll(() => {
  workDir = mkdtempSync(join(tmpdir(), 'goast-angular-client-style-'));
  specFile = join(workDir, 'spec.yml');
  writeFileSync(specFile, spec);
  vi.spyOn(console, 'log').mockImplementation(() => {});
});

afterAll(() => {
  vi.restoreAllMocks();
  rmSync(workDir, { recursive: true, force: true });
});

describe('clientStyle', () => {
  describe("'classes' (default)", () => {
    it('generates no operation functions and no api client', async () => {
      const read = await generate({});
      expect(read('operations', 'pets', 'get-pet.ts')).toBeUndefined();
      expect(read('utils', 'api-client.ts')).toBeUndefined();
      expect(read('utils', 'provide.ts')).toContain('PetsService');
    });
  });

  describe("'functions-and-classes'", () => {
    it('generates one function per operation that takes an api client', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const file = read('operations', 'pets', 'get-pet.ts');
      expect(file).toContain(
        'export function getPet(client: ApiClient, params: GetPetParams, context?: HttpContext): AbortablePromise<GetPetApiResponse>',
      );
      expect(file).toContain('export type GetPetParams =');
      expect(file).toContain("new RequestBuilder(client.rootUrl, '/pets/{id}', 'get')");
      expect(file).toContain('client.http.request(');
    });

    it('makes params optional when no parameter is required', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      expect(read('operations', 'pets', 'list-pets.ts')).toContain(
        'export function listPets(client: ApiClient, params?: ListPetsParams, context?: HttpContext)',
      );
    });

    it('omits params for an operation without parameters', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      expect(read('operations', 'status', 'get-health.ts')).toContain(
        'export function getHealth(client: ApiClient, context?: HttpContext)',
      );
    });

    it('imports only the model files the operation uses', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const imports = read('operations', 'pets', 'get-pet.ts')!
        .split('\n')
        .filter((x) => x.startsWith('import'));
      expect(imports.some((x) => x.includes("'../../models/responses/pets-responses.model'"))).toBe(true);
      expect(imports.filter((x) => /health|services|'\.\.\/\.\.\/models'|list-pets/.test(x))).toEqual([]);
    });

    it('imports the model file of a request body directly', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const imports = read('operations', 'pets', 'create-pet.ts')!
        .split('\n')
        .filter((x) => x.startsWith('import'));
      expect(imports).toContain("import type { Pet } from '../../models/pet';");
    });

    it('generates an operation with several tags once, under its first tag', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      expect(read('operations', 'pets', 'ping.ts')).toBeDefined();
      expect(read('operations', 'status', 'ping.ts')).toBeUndefined();
      expect(read('services', 'status.service.ts')).toContain("import { ping } from '../operations/pets/ping';");
      expect(read('services.ts')!.match(/export \{ ping \}/g)).toHaveLength(1);
    });

    it('provides only the configuration override', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const provide = read('utils', 'provide.ts')!;
      expect(provide).not.toContain('Service');
      expect(provide).toContain('return config ? [{ provide: ApiConfiguration, useValue: config }] : [];');
    });

    it('provides the configuration in root', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      expect(read('utils', 'api-configuration.ts')).toContain("@Injectable({ providedIn: 'root' })");
    });

    it('generates an inject helper that reads rootUrl on every access and references no operation', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes', domainName: 'PetStore' });
      const file = read('utils', 'api-client.ts')!;
      expect(file).toContain('export type PetStoreApiClient = {');
      expect(file).toContain('export function injectPetStoreApiClient(): PetStoreApiClient');
      expect(file).toContain('return createPetStoreApiClient(inject(HttpClient), () => config.rootUrl);');
      expect(file).not.toMatch(/getPet|listPets|getHealth|Service/);
    });

    it('escapes operation function names that are reserved words', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      expect(read('operations', 'pets', 'delete.ts')).toContain('export function delete_(client: ApiClient');
      const service = read('services', 'pets.service.ts')!;
      expect(service).toContain("import { delete_ } from '../operations/pets/delete';");
      expect(service).toContain('public delete(params: DeleteParams');
      expect(service).toContain('return delete_(createApiClient(this.http, () => this.rootUrl), params, context);');
      expect(read('services.ts')).toContain("export { delete_ } from './operations/pets/delete';");
    });

    it('tolerates a service generator that returns no operations', async () => {
      class LegacyGenerator extends DefaultTypeScriptAngularServiceGenerator {
        public override generate(ctx: TypeScriptAngularServiceGeneratorContext) {
          const { operations: _, ...rest } = super.generate(ctx) as TypeScriptAngularServiceGeneratorOutput;
          return rest;
        }
      }
      const read = await generate({}, new LegacyGenerator());
      expect(read('services.ts')).toContain("export { PetsService } from './services/pets.service';");
    });

    it('brands the api client so that clients of other generated APIs are rejected', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const file = read('utils', 'api-client.ts')!;
      expect(file).toContain('declare const apiClientBrand: unique symbol;');
      expect(file).toContain('readonly [apiClientBrand]: true;');
    });

    it('creates branded api clients that read rootUrl on every access', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const file = read('utils', 'api-client.ts')!;
      expect(file).toContain('export function createApiClient(http: HttpClient, getRootUrl: () => string): ApiClient');
      expect(file).toMatch(/get rootUrl\(\) \{ return getRootUrl\(\); \}/);
      expect(file).toContain('as ApiClient;');
    });

    it('keeps the service classes as deprecated root-provided wrappers', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const file = read('services', 'pets.service.ts')!;
      expect(file).toContain('@deprecated');
      expect(file).toContain("@Injectable({ providedIn: 'root' })");
      expect(file).toContain('export class PetsService extends ApiBaseService');
      expect(file).toContain(
        'public getPet(params: GetPetParams, context?: HttpContext): AbortablePromise<GetPetApiResponse>',
      );
      expect(file).toContain('return getPet(createApiClient(this.http, () => this.rootUrl), params, context);');
      expect(read('services', 'status.service.ts')).toContain(
        'return getHealth(createApiClient(this.http, () => this.rootUrl), context);',
      );
    });

    it('exports functions, api client and inject helper from the services index', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes' });
      const index = read('services.ts')!;
      expect(index).toContain("export { getPet } from './operations/pets/get-pet';");
      expect(index).toContain("export type { ApiClient } from './utils/api-client';");
      expect(index).toContain("export { createApiClient, injectApiClient } from './utils/api-client';");
      expect(index).toContain("export { PetsService } from './services/pets.service';");
    });

    it('does not generate provide.ts when provideKind is root', async () => {
      const read = await generate({ clientStyle: 'functions-and-classes', provideKind: 'root' });
      expect(read('utils', 'provide.ts')).toBeUndefined();
      expect(read('utils', 'api-configuration.ts')).toContain("@Injectable({ providedIn: 'root' })");
    });

    it('uses response model names from an overridden getResponseModelName', async () => {
      class Renaming extends DefaultTypeScriptAngularServiceGenerator {
        protected override getResponseModelName(ctx: TypeScriptAngularServiceGeneratorContext, e: ApiEndpoint) {
          return super.getResponseModelName(ctx, e).replace('ApiResponse', 'Renamed');
        }
      }
      const read = await generate({ clientStyle: 'functions-and-classes' }, new Renaming());
      expect(read('operations', 'pets', 'get-pet.ts')).toContain('AbortablePromise<GetPetRenamed>');
      expect(read('models', 'responses', 'pets-responses.model.ts')).toContain('export type GetPetRenamed');
    });
  });

  describe("'functions'", () => {
    it('generates functions and no service classes', async () => {
      const read = await generate({ clientStyle: 'functions' });
      expect(read('operations', 'pets', 'get-pet.ts')).toBeDefined();
      expect(read('services', 'pets.service.ts')).toBeUndefined();
      expect(read('utils', 'api-base-service.ts')).toBeUndefined();
      const index = read('services.ts')!;
      expect(index).not.toContain('Service');
      expect(index).toContain("export { getPet } from './operations/pets/get-pet';");
    });

    it('still generates the response models', async () => {
      const read = await generate({ clientStyle: 'functions' });
      expect(read('models', 'responses', 'pets-responses.model.ts')).toContain('export type GetPetApiResponse');
      expect(read('responses.ts')).toContain('GetPetApiResponse');
    });
  });
});
