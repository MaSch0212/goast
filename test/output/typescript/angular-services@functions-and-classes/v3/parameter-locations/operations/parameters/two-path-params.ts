import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { TwoPathParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation twoPathParams
 */
export type TwoPathParamsParams = {
    id: string;
    sub: number;
  };

export function twoPathParams(
  client: ApiClient,
  params: TwoPathParamsParams,
  context?: HttpContext
): AbortablePromise<TwoPathParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/path/{id}/{sub}', 'get');
  rb.path('id', params.id, {});
  rb.path('sub', params.sub, {});

  return waitForResponse<TwoPathParamsApiResponse>(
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
