import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { ArrayJsonBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation arrayJsonBody
 */
export type ArrayJsonBodyParams = {
    body: (Payload)[];
  };

export function arrayJsonBody(
  client: ApiClient,
  params: ArrayJsonBodyParams,
  context?: HttpContext
): AbortablePromise<ArrayJsonBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/json-array', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<ArrayJsonBodyApiResponse>(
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
