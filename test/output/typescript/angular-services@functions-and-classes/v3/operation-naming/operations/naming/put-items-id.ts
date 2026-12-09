import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { PutItemsIdApiResponse } from '../../models/responses/naming-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation putItemsId
 */
export type PutItemsIdParams = {
    id: string;
  };

export function putItemsId(
  client: ApiClient,
  params: PutItemsIdParams,
  context?: HttpContext
): AbortablePromise<PutItemsIdApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/items/{id}', 'put');
  rb.path('id', params.id, {});

  return waitForResponse<PutItemsIdApiResponse>(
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
