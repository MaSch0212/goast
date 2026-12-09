import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { PathStyleSimpleApiResponse } from '../../models/responses/params-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation pathStyleSimple
 */
export type PathStyleSimpleParams = {
    values: (string)[];
  };

export function pathStyleSimple(
  client: ApiClient,
  params: PathStyleSimpleParams,
  context?: HttpContext
): AbortablePromise<PathStyleSimpleApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/styles/{values}', 'get');
  rb.path('values', params.values, {
    style: 'simple',
    explode: false,
  });

  return waitForResponse<PathStyleSimpleApiResponse>(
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
