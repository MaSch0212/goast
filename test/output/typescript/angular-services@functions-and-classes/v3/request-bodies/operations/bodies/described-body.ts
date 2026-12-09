import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { DescribedBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation describedBody
 */
export type DescribedBodyParams = {
    /**
     * A body with an explanation of its purpose.
     */
    body: Payload;
  };

export function describedBody(
  client: ApiClient,
  params: DescribedBodyParams,
  context?: HttpContext
): AbortablePromise<DescribedBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/described-body', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<DescribedBodyApiResponse>(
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
