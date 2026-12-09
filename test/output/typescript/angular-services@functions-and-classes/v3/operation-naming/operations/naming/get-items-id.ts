import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetItemsIdApiResponse } from '../../models/responses/naming-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getItemsId
 */
export type GetItemsIdParams = {
    id: string;
  };

export function getItemsId(
  client: ApiClient,
  params: GetItemsIdParams,
  context?: HttpContext
): AbortablePromise<GetItemsIdApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/items/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<GetItemsIdApiResponse>(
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
