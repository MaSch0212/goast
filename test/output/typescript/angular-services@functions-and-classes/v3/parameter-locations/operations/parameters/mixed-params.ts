import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { MixedParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation mixedParams
 */
export type MixedParamsParams = {
    id: string;
    filter?: string;
    xTraceId?: string;
    session?: string;
  };

export function mixedParams(
  client: ApiClient,
  params: MixedParamsParams,
  context?: HttpContext
): AbortablePromise<MixedParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/mixed/{id}', 'get');
  rb.path('id', params.id, {});
  rb.query('filter', params.filter, {});
  rb.header('X-Trace-Id', params.xTraceId, {});

  return waitForResponse<MixedParamsApiResponse>(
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
