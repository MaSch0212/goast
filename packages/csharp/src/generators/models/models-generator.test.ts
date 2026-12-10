import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { OpenApiGenerator } from '@goast/core';

import { CSharpModelsGenerator } from './models-generator.ts';

const spec = `
openapi: 3.0.3
info:
  title: Type mappings
  version: 1.0.0
paths: {}
components:
  schemas:
    ProblemDetail:
      type: object
      properties:
        title:
          type: string
    Report:
      type: object
      properties:
        problem:
          $ref: '#/components/schemas/ProblemDetail'
`;

let workDir: string;

async function generate(config: Record<string, unknown>): Promise<string> {
  const outputDir = mkdtempSync(join(workDir, 'out-'));
  await new OpenApiGenerator({ outputDir, newLine: '\n' })
    .useType(CSharpModelsGenerator, config as never)
    .parseAndGenerate(join(workDir, 'spec.yml'));
  return outputDir;
}

describe('CSharpModelsGenerator typeMappings', () => {
  beforeAll(() => {
    workDir = mkdtempSync(join(tmpdir(), 'goast-csharp-models-'));
    writeFileSync(join(workDir, 'spec.yml'), spec);
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterAll(() => {
    vi.restoreAllMocks();
    rmSync(workDir, { recursive: true, force: true });
  });

  it('writes no model for a mapped schema and references the mapped type instead', async () => {
    const outputDir = await generate({ typeMappings: { ProblemDetail: 'Microsoft.AspNetCore.Mvc.ProblemDetails' } });

    expect(readdirSync(join(outputDir, 'Models'))).toEqual(['Report.cs']);
    expect(readFileSync(join(outputDir, 'Models', 'Report.cs'), 'utf8')).toContain(
      'public global::Microsoft.AspNetCore.Mvc.ProblemDetails? Problem { get; init; }',
    );
  });

  it('fails before writing anything when a key names no component schema', async () => {
    const outputDir = join(workDir, 'unknown');

    await expect(
      new OpenApiGenerator({ outputDir, newLine: '\n' })
        .useType(CSharpModelsGenerator, { typeMappings: { ProblemDetails: 'Acme.Problem' } } as never)
        .parseAndGenerate(join(workDir, 'spec.yml')),
    ).rejects.toThrow("The type mappings of 'ProblemDetails' match no schema");
    expect(existsSync(join(outputDir, 'Models'))).toBe(false);
  });
});
