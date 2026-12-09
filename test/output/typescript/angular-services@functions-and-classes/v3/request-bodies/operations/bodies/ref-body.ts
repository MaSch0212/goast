import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { RefBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation refBody
 */
export type RefBodyParams = {
    /**
     * A request body shared through components.requestBodies.
     */
    body: Payload;
  };

export function refBody(
  client: ApiClient,
  params: RefBodyParams,
  context?: HttpContext
): AbortablePromise<RefBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/ref-body', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<RefBodyApiResponse>(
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
