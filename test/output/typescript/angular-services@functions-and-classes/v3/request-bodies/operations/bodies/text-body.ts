import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { TextBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation textBody
 */
export type TextBodyParams = {
    body: string;
  };

export function textBody(
  client: ApiClient,
  params: TextBodyParams,
  context?: HttpContext
): AbortablePromise<TextBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/text', 'post');
  rb.body(params.body, 'text/plain');

  return waitForResponse<TextBodyApiResponse>(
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
