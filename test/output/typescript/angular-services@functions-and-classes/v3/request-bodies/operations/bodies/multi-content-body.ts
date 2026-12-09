import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { MultiContentBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation multiContentBody
 */
export type MultiContentBodyParams = {
    body: Payload;
  };

export function multiContentBody(
  client: ApiClient,
  params: MultiContentBodyParams,
  context?: HttpContext
): AbortablePromise<MultiContentBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/multi-content', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<MultiContentBodyApiResponse>(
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
