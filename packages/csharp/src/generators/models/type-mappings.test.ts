import { describe, expect, it } from 'vitest';

import type { ApiSchema } from '@goast/core';

import { cs } from '../../ast/index.ts';
import { CSharpFileBuilder } from '../../file-builder.ts';
import { defaultCSharpModelsGeneratorConfig } from './models.ts';
import { getComponentSchemaName, getMappedType, parseTypeMapping, validateTypeMappings } from './type-mappings.ts';

/** A schema with only the source location the mapping reads. */
function schemaAt(path: string): ApiSchema {
  return { $src: { file: 'spec.yml', path } } as unknown as ApiSchema;
}

function render(reference: cs.Reference<CSharpFileBuilder>): string {
  const builder = new CSharpFileBuilder('Test', defaultCSharpModelsGeneratorConfig as never);
  builder.append(reference);
  return builder.toString(false);
}

describe('getComponentSchemaName', () => {
  it('reads the component name of an OpenAPI 3 schema and a Swagger 2.0 definition', () => {
    expect(getComponentSchemaName(schemaAt('/components/schemas/ProblemDetail'))).toBe('ProblemDetail');
    expect(getComponentSchemaName(schemaAt('/definitions/ProblemDetail'))).toBe('ProblemDetail');
  });

  it('unescapes the JSON pointer of the name', () => {
    expect(getComponentSchemaName(schemaAt('/components/schemas/a~1b~0c'))).toBe('a/b~c');
  });

  it('has no name for an inline schema', () => {
    expect(getComponentSchemaName(schemaAt('/components/schemas/Report/properties/problem'))).toBeUndefined();
    expect(
      getComponentSchemaName(schemaAt('/paths/~1problems/post/requestBody/content/application~1json/schema')),
    ).toBe(undefined);
  });
});

describe('parseTypeMapping', () => {
  it('writes a type name fully qualified', () => {
    expect(render(parseTypeMapping('P', 'Microsoft.AspNetCore.Mvc.ProblemDetails'))).toBe(
      'global::Microsoft.AspNetCore.Mvc.ProblemDetails',
    );
    expect(render(parseTypeMapping('P', 'global::Acme.Problem'))).toBe('global::Acme.Problem');
  });

  it('rejects a name without a namespace, and an empty name', () => {
    expect(() => parseTypeMapping('P', 'ProblemDetails')).toThrow(
      "The type mapping of schema 'P' must be a fully qualified type name ('Namespace.TypeName'), but is 'ProblemDetails'.",
    );
    expect(() => parseTypeMapping('P', 'Acme.')).toThrow(/fully qualified type name/);
    expect(() => parseTypeMapping('P', '')).toThrow(/fully qualified type name/);
  });

  it('returns a cs.Reference as given', () => {
    const reference = cs.reference('Problem', 'Acme');
    expect(parseTypeMapping('P', reference)).toBe(reference);
  });
});

describe('getMappedType', () => {
  it('maps every schema of the given component name, whichever file declares it', () => {
    const mappings = { ProblemDetail: 'Acme.Problem' };

    expect(getMappedType(mappings, schemaAt('/components/schemas/ProblemDetail'))).toBeDefined();
    expect(getMappedType(mappings, schemaAt('/definitions/ProblemDetail'))).toBeDefined();
    expect(getMappedType(mappings, schemaAt('/components/schemas/Report'))).toBeUndefined();
  });

  it('does not map a name inherited from Object.prototype', () => {
    expect(getMappedType({}, schemaAt('/components/schemas/toString'))).toBeUndefined();
  });
});

describe('validateTypeMappings', () => {
  const schemas = [schemaAt('/components/schemas/ProblemDetail'), schemaAt('/components/schemas/Report')];

  it('accepts mappings of component schemas', () => {
    expect(() => validateTypeMappings({ ProblemDetail: 'Acme.Problem' }, schemas)).not.toThrow();
    expect(() => validateTypeMappings({}, [])).not.toThrow();
  });

  it('rejects a key that names no component schema', () => {
    expect(() => validateTypeMappings({ ProblemDetails: 'Acme.Problem', Other: 'Acme.Other' }, schemas)).toThrow(
      "The type mappings of 'ProblemDetails', 'Other' match no schema under components/schemas (or definitions). " +
        'Mapped schemas are keyed by their component name.',
    );
  });

  it('rejects a value that is no fully qualified type name', () => {
    expect(() => validateTypeMappings({ ProblemDetail: 'Problem' }, schemas)).toThrow(/fully qualified type name/);
  });
});
