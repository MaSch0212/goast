import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Payload } from '../../models/payload';
import type { RefPartApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation refPart
 */
export type RefPartParams = {
    body: {
      payload?: Payload;
    };
  };

export function refPart(
  client: ApiClient,
  params: RefPartParams,
  context?: HttpContext
): AbortablePromise<RefPartApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/ref-part', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<RefPartApiResponse>(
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
