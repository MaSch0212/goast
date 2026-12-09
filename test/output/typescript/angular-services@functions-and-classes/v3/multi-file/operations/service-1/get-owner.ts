import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetOwnerApiResponse } from '../../models/responses/service-1-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getOwner
 */
export type GetOwnerParams = {
    id: string;
  };

export function getOwner(
  client: ApiClient,
  params: GetOwnerParams,
  context?: HttpContext
): AbortablePromise<GetOwnerApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/owners/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<GetOwnerApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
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
