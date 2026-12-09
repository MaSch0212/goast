import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ThreeParamsApiResponse } from '../../models/responses/paths-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation threeParams
 */
export type ThreeParamsParams = {
    p1: string;
    p2: string;
    p3: string;
  };

export function threeParams(
  client: ApiClient,
  params: ThreeParamsParams,
  context?: HttpContext
): AbortablePromise<ThreeParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/a/{p1}/b/{p2}/c/{p3}', 'get');
  rb.path('p1', params.p1, {});
  rb.path('p2', params.p2, {});
  rb.path('p3', params.p3, {});

  return waitForResponse<ThreeParamsApiResponse>(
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
