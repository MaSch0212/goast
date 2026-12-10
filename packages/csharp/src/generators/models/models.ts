import type {
  ApiSchema,
  DefaultGenerationProviderConfig,
  OpenApiSchemasGenerationProviderContext,
  SourceBuilder,
} from '@goast/core';

import type { cs } from '../../ast/index.ts';
import { type CSharpGeneratorConfig, defaultCSharpGeneratorConfig } from '../../config.ts';

export type CSharpModelsGeneratorConfig = CSharpGeneratorConfig & {
  /**
   * The suffix to append to the root namespace for generated models.
   * @default '.Models'
   */
  namespaceSuffix: string | ((schema: ApiSchema) => string);

  /**
   * The directory (relative to `outputDir`) the model files are written to.
   * @default 'Models'
   */
  modelsDir: string;

  /**
   * Whether models are immutable: properties are `{ get; init; }` and collections are `IReadOnlyList<T>` and
   * `IReadOnlyDictionary<string, T>`. When `false`, properties are `{ get; set; }` and collections are `List<T>` and
   * `Dictionary<string, T>`.
   * @default true
   */
  immutableTypes: boolean;

  /**
   * Determines how `oneOf` schemas should be treated.
   * - `treat-as-any-of`: Treat `oneOf` schemas as `anyOf` schemas.
   * - `treat-as-all-of`: Treat `oneOf` schemas as `allOf` schemas.
   * @default 'treat-as-any-of'
   */
  oneOfBehavior: 'treat-as-any-of' | 'treat-as-all-of';

  /**
   * Determines how schemas of type `object` without properties should be treated.
   * - `use-any`: Use `JsonElement` for empty object schemas.
   * - `generate-empty-class`: Generate an empty record for empty object schemas.
   * @default 'generate-empty-class'
   */
  emptyObjectTypeBehavior: 'use-any' | 'generate-empty-class';

  /**
   * Whether to add `System.ComponentModel.DataAnnotations` attributes (`[StringLength]`, `[Range]`, ...) to generated
   * models, and to implement `IValidatableObject` in them: a generated `Validate` method checks the same constraints
   * without reflection and validates the records a model holds. The generated server code validates request bodies
   * through it.
   * @default true
   */
  addDataAnnotations: boolean;

  /**
   * Schemas that stand for an existing type instead of a generated one, keyed by their name under
   * `components/schemas` (`definitions` in Swagger 2.0). No file is written for a mapped schema, and every reference to
   * it (properties, array items, dictionary values and the bodies of the services generators) uses the existing type.
   *
   * A value is a fully qualified type name (`'Microsoft.AspNetCore.Mvc.ProblemDetails'`), which the generated code
   * writes as `global::Microsoft.AspNetCore.Mvc.ProblemDetails`, so it cannot clash with a type of the same name in
   * another imported namespace. A `cs.Reference` is written as given, with a `using` for its namespace, for a type a
   * name cannot express, such as a generic type.
   *
   * - The mapping is never inferred: the existing type must match the schema on the wire.
   * - When several specification files define a schema of the same name, the mapping applies to all of them.
   * - Inline schemas have no component name and cannot be mapped.
   * - A key that names no component schema is an error, as is a name without a namespace.
   *
   * @example { ProblemDetail: 'Microsoft.AspNetCore.Mvc.ProblemDetails' }
   * @default {}
   */
  typeMappings: Readonly<Record<string, string | cs.Reference<SourceBuilder>>>;
};

export const defaultCSharpModelsGeneratorConfig: DefaultGenerationProviderConfig<CSharpModelsGeneratorConfig> = {
  ...defaultCSharpGeneratorConfig,

  namespaceSuffix: '.Models',
  modelsDir: 'Models',
  immutableTypes: true,
  oneOfBehavior: 'treat-as-any-of',
  emptyObjectTypeBehavior: 'generate-empty-class',
  addDataAnnotations: true,
  typeMappings: {},
};

export type CSharpModelsGeneratorInput = {};

export type CSharpModelsGeneratorOutput = {
  csharp: {
    models: {
      [schemaId: string]: CSharpModelGeneratorOutput;
    };
  };
};

export type CSharpModelGeneratorOutput = { type: cs.Reference<SourceBuilder> };

export type CSharpModelsGeneratorContext = OpenApiSchemasGenerationProviderContext<
  CSharpModelsGeneratorInput,
  CSharpModelsGeneratorOutput,
  CSharpModelsGeneratorConfig,
  CSharpModelGeneratorOutput
>;

export type CSharpModelGeneratorContext = CSharpModelsGeneratorContext & {
  schema: ApiSchema;
};
