import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { OptionalJsonBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation optionalJsonBody
 */
export type OptionalJsonBodyParams = {
    body?: Payload;
  };

export function optionalJsonBody(
  client: ApiClient,
  params?: OptionalJsonBodyParams,
  context?: HttpContext
): AbortablePromise<OptionalJsonBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/json-optional', 'post');
  if (params) {
    rb.body(params.body, 'application/json');
  }

  return waitForResponse<OptionalJsonBodyApiResponse>(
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
