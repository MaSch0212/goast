import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { RefParamApiResponse } from '../../models/responses/inheritance-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation refParam
 */
export type RefParamParams = {
    id: string;
    page?: number;
  };

export function refParam(
  client: ApiClient,
  params: RefParamParams,
  context?: HttpContext
): AbortablePromise<RefParamApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/ref-param/{id}', 'get');
  rb.path('id', params.id, {});
  rb.query('page', params.page, {});

  return waitForResponse<RefParamApiResponse>(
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
