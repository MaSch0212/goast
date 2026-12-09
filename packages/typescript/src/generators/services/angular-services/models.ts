import type {
  ApiEndpoint,
  ApiSchema,
  ApiService,
  DefaultGenerationProviderConfig,
  ExtendedStringCasing,
  Nullable,
  OpenApiServicesGenerationProviderContext,
} from '@goast/core';

import type { ts } from '../../../ast/index.ts';
import type { TypeScriptExportOutput } from '../../../common-results.ts';
import { defaultTypeScriptGeneratorConfig, type TypeScriptGeneratorConfig } from '../../../config.ts';
import type { TypeScriptFileBuilder } from '../../../file-builder.ts';
import type { TypeScriptModelGeneratorOutput } from '../../models/index.ts';
import type { getReferenceFactories } from './refs.ts';

/**
 * The options of the `TypeScriptAngularServicesGenerator`. They extend the common TypeScript generator options with
 * the settings for the services, their response models and the utility files.
 */
export type TypeScriptAngularServicesGeneratorConfig = TypeScriptGeneratorConfig & {
  /**
   * What the API client code consists of.
   * - `classes` - one service class per OpenAPI service (tag), with one method per endpoint
   * - `functions-and-classes` - one exported function per endpoint in its own file, taking an `ApiClient`, plus the
   *   service classes as deprecated wrappers that delegate to the functions
   * - `functions` - only the functions per endpoint, no service classes
   *
   * With `functions-and-classes` and `functions`, the configuration class and the service classes are provided in
   * `root`, the provide function only provides a given configuration, and `utils/api-client.ts` contains the
   * `{domainName}ApiClient` type, branded so that the client of another generated API is rejected, an
   * `inject{domainName}ApiClient` function that creates one in an injection context, and `create{domainName}ApiClient`.
   * The service classes then use the configuration provided in root, also when `provide{domainName}Api(config)` is
   * called in the providers of a component or route: provide such configurations in the application's root injector.
   * An endpoint function whose name is a reserved word gets a `_` suffix, e.g. `delete_`.
   * @default 'classes'
   */
  clientStyle: 'classes' | 'functions-and-classes' | 'functions';

  /**
   * How the services should be provided in the Angular application.
   * - `root` - provides all the services using `Injectable({ providedIn: 'root' })`
   * - `provide-fn` - generates a function `provideApiClients` that provides the services
   * @default 'provide-fn'
   */
  provideKind: 'root' | 'provide-fn';

  /**
   * The domain name of the API. Used as a prefix for exported components (e.g. `ApiConfiguration`).
   * @default undefined
   */
  domainName: Nullable<string>;

  /**
   * Whether to use strict response types for the services.
   * If enabled only the status codes are included that are defined in the OpenAPI specification or the `defaultStatusCodeResponseTypes` option.
   * @default true
   */
  strictResponseTypes: boolean;

  /**
   * The default response types for status codes that are not defined in the OpenAPI specification.
   * @example
   * {
   *   400: {
   *     parser: 'json',
   *     type: schemas =>
   *       schemas.find(s => s.name === 'BadRequestResponse')
   *         ?? throwExp('BadRequestResponse not found'),
   *   },
   *   404: null,
   *   500: {
   *     parser: 'json',
   *     type: ts.refs.any(),
   *   },
   * }
   * @default
   * {
   *   401: null,
   *   403: null,
   *   500: null,
   * }
   */
  defaultStatusCodeResponseTypes: Record<
    number,
    {
      parser: 'text' | 'json';
      type: Exclude<ts.Type<TypeScriptFileBuilder>, Function> | ((schemas: readonly ApiSchema[]) => ApiSchema);
    } | null
  >;

  /**
   * The default content type which is used for the request. If not defined the first one defined in the OpenApi specification is used.
   * @default undefined
   */
  defaultRequestContentType: Nullable<string>;

  /**
   * The default content type which is used for the success response. If not defined the first one defined in the OpenApi specification is used.
   * @default undefined
   */
  defaultSuccessResponseContentType: Nullable<string>;

  /**
   * The possible status codes that any API endpoint can return.
   * This is only used when `strictResponseTypes` is set to `false`.
   * @default
   * [100, 101, 102, 103, 200, 201, 202, 203, 204, 205, 206, 207, 208, 226, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 421, 422, 423, 424, 425, 426, 428, 429, 431, 451, 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, 511]
   */
  possibleStatusCodes: number[];

  /**
   * Explicitly set the root URL of the API. If `undefined`, the root URL is taken from the first `server` in the OpenAPI specification.
   * @default undefined
   */
  rootUrl: Nullable<string | RegExp | ((rootUrl: string) => string)>;

  /**
   * Modifier that is applied to the path of each endpoint.
   * @default undefined
   */
  pathModifier: Nullable<RegExp | ((path: string, endpoint: ApiEndpoint) => string)>;

  /**
   * The directory where the services should be saved. The path is relative to the output directory.
   * @default 'services'
   */
  servicesDir: string;

  /**
   * The casing of the file names for the services. If nullish, the `fileNameCasing` is used.
   * @default { casing: 'kebab', suffix: '.service' }
   */
  serviceFileNameCasing: Nullable<ExtendedStringCasing>;

  /**
   * The path to the index file where all services should be exported. The path is relative to the output directory. If nullish, no index file will be generated.
   * @default 'services.ts'
   */
  servicesIndexFile: Nullable<string>;

  /**
   * The directory where the response models should be saved. The path is relative to the output directory.
   * @default 'models/responses'
   */
  responseModelsDir: string;

  /**
   * The casing of the file names for the response models. If nullish, the `fileNameCasing` is used.
   * @default { casing: 'kebab', suffix: '-responses.model' }
   */
  responseModelFileNameCasing: Nullable<ExtendedStringCasing>;

  /**
   * The path to the index file where all response models should be exported. The path is relative to the output directory. If nullish, no index file will be generated.
   * @default 'responses.ts'
   */
  responseModelsIndexFile: Nullable<string>;

  /**
   * The directory where the endpoint functions are saved, one subdirectory per service. The path is relative to the
   * output directory. Only used if `clientStyle` is not `classes`.
   * @default 'operations'
   */
  operationsDir: string;

  /**
   * The directory where the utilies should be saved. The path is relative to the output directory.
   * @default 'utils'
   */
  utilsDir: string;
};

/**
 * The default values of the `TypeScriptAngularServicesGeneratorConfig` options. Options that are not set take these
 * values.
 * @see TypeScriptAngularServicesGeneratorConfig
 */
export const defaultTypeScriptAngularServicesGeneratorConfig: DefaultGenerationProviderConfig<TypeScriptAngularServicesGeneratorConfig> =
  {
    ...defaultTypeScriptGeneratorConfig,

    clientStyle: 'classes',
    provideKind: 'provide-fn',
    domainName: undefined,
    strictResponseTypes: true,
    defaultStatusCodeResponseTypes: {
      401: null,
      403: null,
      500: null,
    },
    defaultRequestContentType: undefined,
    defaultSuccessResponseContentType: undefined,
    possibleStatusCodes: [
      100, 101, 102, 103, 200, 201, 202, 203, 204, 205, 206, 207, 208, 226, 300, 301, 302, 303, 304, 305, 306, 307, 308,
      400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 421, 422, 423, 424, 425,
      426, 428, 429, 431, 451, 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, 511,
    ],
    rootUrl: undefined,
    pathModifier: undefined,

    servicesDir: 'services',
    serviceFileNameCasing: { casing: 'kebab', suffix: '.service' },
    servicesIndexFile: 'services.ts',
    responseModelsDir: 'models/responses',
    responseModelFileNameCasing: { casing: 'kebab', suffix: '-responses.model' },
    responseModelsIndexFile: 'responses.ts',
    operationsDir: 'operations',
    utilsDir: 'utils',
  };

/**
 * The input of the `TypeScriptAngularServicesGenerator`. It contains the models generated before, which the services
 * use for their parameter and response types.
 */
export type TypeScriptAngularServicesGeneratorInput = {
  /**
   * The TypeScript results of the models generator.
   */
  typescript: {
    /**
     * The generated models, keyed by the ID of their schema (`ApiSchema['id']`).
     */
    models: {
      /**
       * The result of the model for the schema with the given ID.
       */
      [schemaId: string]: TypeScriptModelGeneratorOutput;
    };
  };
};

/**
 * The output of the `TypeScriptAngularServicesGenerator`. Later generators read the generated services and index files
 * from it.
 */
export type TypeScriptAngularServicesGeneratorOutput = {
  /**
   * The TypeScript results of the services generator.
   */
  typescript: {
    /**
     * The generated services, keyed by the ID of their service (`ApiService['id']`).
     */
    services: {
      /**
       * The result of the service with the given ID.
       */
      [serviceId: string]: TypeScriptAngularServiceGeneratorOutput;
    };
    /**
     * The index files that were generated.
     */
    indexFiles: {
      /**
       * The path to the services index file, or `null` if `servicesIndexFile` is nullish.
       */
      services: Nullable<string>;
      /**
       * The path to the response models index file, or `null` if `responseModelsIndexFile` is nullish.
       */
      responseModels: Nullable<string>;
    };
  };
};

/**
 * The result of generating a single Angular service. `component` is the name of the service class, and `filePath` is
 * the file it is written to. Both are `undefined` if `clientStyle` is `functions`, which generates no service class.
 */
export type TypeScriptAngularServiceGeneratorOutput = (
  | TypeScriptExportOutput
  | { component?: undefined; filePath?: undefined }
) & {
  /**
   * The response models of the service, keyed by the ID of their endpoint (`ApiEndpoint['id']`).
   */
  responseModels: {
    /**
     * The export of the response model for the endpoint with the given ID.
     */
    [operationId: string]: TypeScriptExportOutput;
  };
  /**
   * The endpoint functions of the service, keyed by the ID of their endpoint (`ApiEndpoint['id']`). Empty if
   * `clientStyle` is `classes`.
   */
  operations?: {
    /**
     * The export of the function for the endpoint with the given ID.
     */
    [operationId: string]: TypeScriptExportOutput;
  };
};

/**
 * The context of the `TypeScriptAngularServicesGenerator`. It is passed to the services generator, and each service
 * generator receives it together with its `service`.
 */
export type TypeScriptAngularServicesGeneratorContext = OpenApiServicesGenerationProviderContext<
  TypeScriptAngularServicesGeneratorInput,
  TypeScriptAngularServicesGeneratorOutput,
  TypeScriptAngularServicesGeneratorConfig,
  TypeScriptAngularServiceGeneratorOutput
> & {
  /**
   * The factories for the references to the utility files and the generated API infrastructure.
   * See `getReferenceFactories`.
   */
  refs: ReturnType<typeof getReferenceFactories>;
};

/**
 * The context of the `TypeScriptAngularServiceGenerator` for a single service.
 * @see TypeScriptAngularServicesGeneratorContext
 */
export type TypeScriptAngularServiceGeneratorContext = TypeScriptAngularServicesGeneratorContext & {
  /**
   * The service to generate the Angular service class for.
   */
  readonly service: ApiService;
};
