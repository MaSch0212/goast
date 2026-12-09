import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { InlineJsonBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation inlineJsonBody
 */
export type InlineJsonBodyParams = {
    body: {
      name: string;
      count?: number;
    };
  };

export function inlineJsonBody(
  client: ApiClient,
  params: InlineJsonBodyParams,
  context?: HttpContext
): AbortablePromise<InlineJsonBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/json-inline', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<InlineJsonBodyApiResponse>(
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
