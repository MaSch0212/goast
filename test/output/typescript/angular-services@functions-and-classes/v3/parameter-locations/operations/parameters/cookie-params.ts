import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { CookieParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation cookieParams
 */
export type CookieParamsParams = {
    session?: string;
  };

export function cookieParams(
  client: ApiClient,
  params?: CookieParamsParams,
  context?: HttpContext
): AbortablePromise<CookieParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/cookie', 'get');
  if (params) {
  }

  return waitForResponse<CookieParamsApiResponse>(
    client.http.request(rb.build({
      responseType: 'text',
      accept: '*/*',
      context,
    })),
    {
      errorResponseTypes: {
        401: 'text',
        403: 'text',
        500: 'text',
      }
    }
  )
}
