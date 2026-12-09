import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { InheritsParamsApiResponse } from '../../models/responses/inheritance-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation inheritsParams
 */
export type InheritsParamsParams = {
    id: string;
    common?: string;
  };

export function inheritsParams(
  client: ApiClient,
  params: InheritsParamsParams,
  context?: HttpContext
): AbortablePromise<InheritsParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/inherited/{id}', 'get');
  rb.path('id', params.id, {});
  rb.query('common', params.common, {});

  return waitForResponse<InheritsParamsApiResponse>(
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
