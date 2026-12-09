import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { OpenApiGenerator } from '@goast/core';

import { TypeScriptModelsGenerator } from '../../models/models-generator.ts';
import { TypeScriptEasyNetworkStubsGenerator } from './easy-network-stubs-generator.ts';

const spec = `
openapi: 3.0.0
info: { title: Test, version: 1.0.0 }
paths:
  /pets:
    get:
      operationId: listPets
      tags: [Pets]
      responses:
        '204': { description: Ok. }
`;

let workDir: string;
let index: string;

beforeAll(async () => {
  workDir = mkdtempSync(join(tmpdir(), 'goast-easy-network-stubs-'));
  const specFile = join(workDir, 'spec.yml');
  writeFileSync(specFile, spec);
  vi.spyOn(console, 'log').mockImplementation(() => {});
  await new OpenApiGenerator({ outputDir: workDir })
    .useType(TypeScriptModelsGenerator, {} as never)
    .useType(TypeScriptEasyNetworkStubsGenerator, { domainName: 'PetStore' } as never)
    .parseAndGenerate(specFile);
  index = readFileSync(join(workDir, 'stubs.ts'), 'utf8');
});

afterAll(() => {
  vi.restoreAllMocks();
  rmSync(workDir, { recursive: true, force: true });
});

describe('TypeScriptEasyNetworkStubsGenerator', () => {
  it('exports the helper that creates a stub group on its own', () => {
    expect(index).toContain("export { createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';");
  });

  it('marks the class that combines all stub groups as deprecated', () => {
    expect(index).toMatch(
      /@deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`[^/]*\*\/\nexport class PetStoreApiStubs/,
    );
  });
});
