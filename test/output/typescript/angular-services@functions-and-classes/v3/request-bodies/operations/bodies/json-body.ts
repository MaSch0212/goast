import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { JsonBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation jsonBody
 */
export type JsonBodyParams = {
    body: Payload;
  };

export function jsonBody(
  client: ApiClient,
  params: JsonBodyParams,
  context?: HttpContext
): AbortablePromise<JsonBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/json', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<JsonBodyApiResponse>(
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
