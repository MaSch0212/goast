import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { MatrixPathApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation matrixPath
 */
export type MatrixPathParams = {
    values: (string)[];
  };

export function matrixPath(
  client: ApiClient,
  params: MatrixPathParams,
  context?: HttpContext
): AbortablePromise<MatrixPathApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/matrix-path/{values}', 'get');
  rb.path('values', params.values, {
    style: 'matrix',
    explode: false,
  });

  return waitForResponse<MatrixPathApiResponse>(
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
