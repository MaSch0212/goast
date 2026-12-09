import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { SimpleHeaderApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation simpleHeader
 */
export type SimpleHeaderParams = {
    xTags?: (string)[];
  };

export function simpleHeader(
  client: ApiClient,
  params?: SimpleHeaderParams,
  context?: HttpContext
): AbortablePromise<SimpleHeaderApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/simple-header', 'get');
  if (params) {
    rb.header('X-Tags', params.xTags, {
      style: 'simple',
      explode: false,
    });
  }

  return waitForResponse<SimpleHeaderApiResponse>(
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
