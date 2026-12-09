import { ApiConfiguration } from './api-configuration';

import type { Provider } from '@angular/core';

/**
 * Provides the given API configuration. Without a configuration, the default one that is provided in root is used.
 */
export function provideApi(config?: ApiConfiguration): Provider {
  return config ? [{ provide: ApiConfiguration, useValue: config }] : [];
}
