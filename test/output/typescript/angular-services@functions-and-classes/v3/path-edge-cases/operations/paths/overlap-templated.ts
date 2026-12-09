import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { OverlapTemplatedApiResponse } from '../../models/responses/paths-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation overlapTemplated
 */
export type OverlapTemplatedParams = {
    id: string;
  };

export function overlapTemplated(
  client: ApiClient,
  params: OverlapTemplatedParams,
  context?: HttpContext
): AbortablePromise<OverlapTemplatedApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/overlap/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<OverlapTemplatedApiResponse>(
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
