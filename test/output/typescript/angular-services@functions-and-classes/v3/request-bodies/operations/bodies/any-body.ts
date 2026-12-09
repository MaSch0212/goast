import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { AnyBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation anyBody
 */
export type AnyBodyParams = {
    body: unknown;
  };

export function anyBody(
  client: ApiClient,
  params: AnyBodyParams,
  context?: HttpContext
): AbortablePromise<AnyBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/any', 'post');
  rb.body(params.body, '*/*');

  return waitForResponse<AnyBodyApiResponse>(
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
