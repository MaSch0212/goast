import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { AllowEmptyValueParamApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation allowEmptyValueParam
 */
export type AllowEmptyValueParamParams = {
    search?: string;
  };

export function allowEmptyValueParam(
  client: ApiClient,
  params?: AllowEmptyValueParamParams,
  context?: HttpContext
): AbortablePromise<AllowEmptyValueParamApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/empty-value', 'get');
  if (params) {
    rb.query('search', params.search, {});
  }

  return waitForResponse<AllowEmptyValueParamApiResponse>(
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
