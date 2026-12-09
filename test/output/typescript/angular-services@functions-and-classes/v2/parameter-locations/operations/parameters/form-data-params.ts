import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FormDataParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation formDataParams
 */
export type FormDataParamsParams = {
    title?: unknown;
    count?: unknown;
    active?: unknown;
  };

export function formDataParams(
  client: ApiClient,
  params?: FormDataParamsParams,
  context?: HttpContext
): AbortablePromise<FormDataParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/form', 'post');
  if (params) {
  }

  return waitForResponse<FormDataParamsApiResponse>(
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
