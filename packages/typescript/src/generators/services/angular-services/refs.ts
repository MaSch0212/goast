import { join, resolve } from 'node:path';

import { toCasing } from '@goast/core';

import { ts } from '../../../ast/index.ts';

import type { TypeScriptAngularServicesGeneratorConfig } from './models.ts';

/**
 * Creates the factories for the references to the Angular utility files and the generated API infrastructure.
 *
 * The references point into `{outputDir}/{utilsDir}`. `abortablePromise` and `waitForResponse` are exported by
 * `angular-service.utils.ts`, `requestBuilder` by `request-builder.ts`, and `apiConfiguration`, `apiBaseService`,
 * `httpStatusCode`, `provide`, `apiClient`, `injectApiClient` and `createApiClient` by the files that the services generator writes.
 *
 * @param options The services generator configuration. It determines the names and the location of the references.
 * @returns The reference factories, keyed by the name of the referenced component.
 * @see TypeScriptAngularServicesGeneratorConfig
 */
// See packages/typescript/assets/client/angular for reference
export function getReferenceFactories(options: TypeScriptAngularServicesGeneratorConfig): {
  abortablePromise: ts.GenericModuleReferenceFactory<1>;
  waitForResponse: ts.GenericModuleReferenceFactory<1>;
  requestBuilder: ts.ModuleReferenceFactory;
  apiConfiguration: ts.ModuleReferenceFactory;
  apiBaseService: ts.ModuleReferenceFactory;
  httpStatusCode: ts.ModuleReferenceFactory;
  provide: ts.ModuleReferenceFactory;
  apiClient: ts.ModuleReferenceFactory;
  injectApiClient: ts.ModuleReferenceFactory;
  createApiClient: ts.ModuleReferenceFactory;
} {
  const utilsDirPath = resolve(options.outputDir, options.utilsDir);
  return {
    // angular-service.utils.ts
    abortablePromise: ts.reference.genericFactory<1>(
      'AbortablePromise',
      join(utilsDirPath, 'angular-service.utils.ts'),
      {
        importType: 'type-import',
      },
    ),
    waitForResponse: ts.reference.genericFactory<1>('waitForResponse', join(utilsDirPath, 'angular-service.utils.ts')),

    // request-builder.ts
    requestBuilder: ts.reference.factory('RequestBuilder', join(utilsDirPath, 'request-builder.ts')),

    // api-configuration.ts - generated in angular-services-generator.ts
    apiConfiguration: ts.reference.factory(
      toCasing(`${options.domainName ?? ''}ApiConfiguration`, options.typeNameCasing),
      join(utilsDirPath, 'api-configuration.ts'),
    ),

    // api-base-service.ts - generated in angular-service-generator.ts
    apiBaseService: ts.reference.factory('ApiBaseService', join(utilsDirPath, 'api-base-service.ts')),

    // http-status-code.ts - generated in angular-services-generator.ts
    httpStatusCode: ts.reference.factory('HttpStatusCode', join(utilsDirPath, 'http-status-code.ts'), {
      importType: 'type-import',
    }),

    // provide.ts - generated in angular-services-generator.ts
    provide: ts.reference.factory(
      toCasing(`provide_${options.domainName ?? ''}_Api`, options.functionNameCasing),
      join(utilsDirPath, 'provide.ts'),
    ),

    // api-client.ts - generated in angular-services-generator.ts
    apiClient: ts.reference.factory(
      toCasing(`${options.domainName ?? ''}ApiClient`, options.typeNameCasing),
      join(utilsDirPath, 'api-client.ts'),
      { importType: 'type-import' },
    ),
    injectApiClient: ts.reference.factory(
      toCasing(`inject_${options.domainName ?? ''}_ApiClient`, options.functionNameCasing),
      join(utilsDirPath, 'api-client.ts'),
    ),
    createApiClient: ts.reference.factory(
      toCasing(`create_${options.domainName ?? ''}_ApiClient`, options.functionNameCasing),
      join(utilsDirPath, 'api-client.ts'),
    ),
  };
}
