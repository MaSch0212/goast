import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetItemsIdSubItemsSubIdApiResponse } from '../../models/responses/naming-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getItemsIdSubItemsSubId
 */
export type GetItemsIdSubItemsSubIdParams = {
    id: string;
    subId: string;
  };

export function getItemsIdSubItemsSubId(
  client: ApiClient,
  params: GetItemsIdSubItemsSubIdParams,
  context?: HttpContext
): AbortablePromise<GetItemsIdSubItemsSubIdApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/items/{id}/sub-items/{subId}', 'get');
  rb.path('id', params.id, {});
  rb.path('subId', params.subId, {});

  return waitForResponse<GetItemsIdSubItemsSubIdApiResponse>(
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
