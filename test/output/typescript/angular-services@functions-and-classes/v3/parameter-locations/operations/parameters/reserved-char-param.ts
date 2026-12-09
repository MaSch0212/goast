import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ReservedCharParamApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation reservedCharParam
 */
export type ReservedCharParamParams = {
    filter?: string;
  };

export function reservedCharParam(
  client: ApiClient,
  params?: ReservedCharParamParams,
  context?: HttpContext
): AbortablePromise<ReservedCharParamApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/reserved', 'get');
  if (params) {
    rb.query('filter', params.filter, {});
  }

  return waitForResponse<ReservedCharParamApiResponse>(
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
