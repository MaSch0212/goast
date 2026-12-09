import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { PatchItemsIdApiResponse } from '../../models/responses/naming-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation patchItemsId
 */
export type PatchItemsIdParams = {
    id: string;
  };

export function patchItemsId(
  client: ApiClient,
  params: PatchItemsIdParams,
  context?: HttpContext
): AbortablePromise<PatchItemsIdApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/items/{id}', 'patch');
  rb.path('id', params.id, {});

  return waitForResponse<PatchItemsIdApiResponse>(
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
