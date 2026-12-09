import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { BodyParamApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation bodyParam
 */
export type BodyParamParams = {
    payload: Payload;
  };

export function bodyParam(
  client: ApiClient,
  params: BodyParamParams,
  context?: HttpContext
): AbortablePromise<BodyParamApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/body', 'post');


  return waitForResponse<BodyParamApiResponse>(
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
