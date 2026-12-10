import type { ApiSchema, SourceBuilder } from '@goast/core';

import { cs } from '../../ast/index.ts';
import type { CSharpModelsGeneratorConfig } from './models.ts';

type TypeMappings = CSharpModelsGeneratorConfig['typeMappings'];

/**
 * The name of a schema under `components/schemas` (`definitions` in Swagger 2.0), or `undefined` for a schema declared
 * anywhere else, such as an inline schema.
 */
export function getComponentSchemaName(schema: ApiSchema): string | undefined {
  const match = /^\/(?:components\/schemas|definitions)\/([^/]+)$/.exec(schema.$src.path);
  return match?.[1].replaceAll('~1', '/').replaceAll('~0', '~');
}

/**
 * The existing type a `typeMappings` value stands for. Throws for a name without a namespace.
 *
 * A name is written fully qualified (`global::Namespace.TypeName`) rather than imported with a `using`: another
 * namespace a generated file imports may declare a type of the same name (`FastEndpoints.ProblemDetails`, or a
 * generated model), which would make the short name ambiguous.
 */
export function parseTypeMapping(
  key: string,
  value: string | cs.Reference<SourceBuilder>,
): cs.Reference<SourceBuilder> {
  if (typeof value !== 'string') return value;
  const qualifiedName = value.replace(/^global::/, '');
  const index = qualifiedName.lastIndexOf('.');
  const namespace = index > 0 ? qualifiedName.slice(0, index) : '';
  const name = qualifiedName.slice(index + 1);
  if (!namespace || !name) {
    throw new Error(
      `The type mapping of schema '${key}' must be a fully qualified type name ('Namespace.TypeName'), but is '${value}'.`,
    );
  }
  return cs.reference(`global::${qualifiedName}`);
}

/** The existing type a schema is mapped to, or `undefined` when it is not mapped. */
export function getMappedType(mappings: TypeMappings, schema: ApiSchema): cs.Reference<SourceBuilder> | undefined {
  const name = getComponentSchemaName(schema);
  return name !== undefined && Object.hasOwn(mappings, name) ? parseTypeMapping(name, mappings[name]) : undefined;
}

/**
 * Checks every mapping before anything is generated: its value must name a type, and its key a component schema.
 * A key that matches no schema is almost always a typo, which would otherwise silently generate the model.
 */
export function validateTypeMappings(mappings: TypeMappings, schemas: Iterable<ApiSchema>): void {
  const keys = Object.keys(mappings);
  if (keys.length === 0) return;

  for (const key of keys) parseTypeMapping(key, mappings[key]);

  const names = new Set<string>();
  for (const schema of schemas) {
    const name = getComponentSchemaName(schema);
    if (name !== undefined) names.add(name);
  }
  const unknown = keys.filter((key) => !names.has(key));
  if (unknown.length > 0) {
    throw new Error(
      `The type mappings of ${unknown.map((key) => `'${key}'`).join(', ')} match no schema under components/schemas ` +
        `(or definitions). Mapped schemas are keyed by their component name.`,
    );
  }
}
