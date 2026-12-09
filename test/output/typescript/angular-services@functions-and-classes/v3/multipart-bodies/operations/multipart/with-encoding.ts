import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { WithEncodingApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation withEncoding
 */
export type WithEncodingParams = {
    body: {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    };
  };

export function withEncoding(
  client: ApiClient,
  params: WithEncodingParams,
  context?: HttpContext
): AbortablePromise<WithEncodingApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/encoded', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<WithEncodingApiResponse>(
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
