import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { BinaryBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation binaryBody
 */
export type BinaryBodyParams = {
    body: Blob;
  };

export function binaryBody(
  client: ApiClient,
  params: BinaryBodyParams,
  context?: HttpContext
): AbortablePromise<BinaryBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/binary', 'post');
  rb.body(params.body, 'application/octet-stream');

  return waitForResponse<BinaryBodyApiResponse>(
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
