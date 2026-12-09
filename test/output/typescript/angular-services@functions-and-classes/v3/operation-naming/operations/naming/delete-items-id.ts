import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { DeleteItemsIdApiResponse } from '../../models/responses/naming-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation deleteItemsId
 */
export type DeleteItemsIdParams = {
    id: string;
  };

export function deleteItemsId(
  client: ApiClient,
  params: DeleteItemsIdParams,
  context?: HttpContext
): AbortablePromise<DeleteItemsIdApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/items/{id}', 'delete');
  rb.path('id', params.id, {});

  return waitForResponse<DeleteItemsIdApiResponse>(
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
