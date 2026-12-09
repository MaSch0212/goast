import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

import { ApiConfiguration } from './api-configuration';

declare const apiClientBrand: unique symbol;

/**
 * The HTTP client and root URL that the endpoint functions send requests with.
 * Branded, so that the client of another generated API is rejected. Create one with `injectApiClient` or `createApiClient`.
 */
export type ApiClient = {
    readonly http: HttpClient;
    readonly rootUrl: string;
    readonly [apiClientBrand]: true;
  };

/**
 * Creates an `ApiClient` whose root URL is read from `getRootUrl` on every access.
 */
export function createApiClient(http: HttpClient, getRootUrl: () => string): ApiClient {
  return {
    http,
    get rootUrl() {
      return getRootUrl();
    },
  } as ApiClient;
}

/**
 * Creates an `ApiClient` from the injected `HttpClient` and `ApiConfiguration`. Must be called in an injection context.
 * The root URL is read from the configuration on every access, so later changes to it apply.
 */
export function injectApiClient(): ApiClient {
  const config = inject(ApiConfiguration);
  return createApiClient(inject(HttpClient), () => config.rootUrl);
}
