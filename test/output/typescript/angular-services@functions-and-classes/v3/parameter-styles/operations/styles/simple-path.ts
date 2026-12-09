import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { SimplePathApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation simplePath
 */
export type SimplePathParams = {
    values: (string)[];
  };

export function simplePath(
  client: ApiClient,
  params: SimplePathParams,
  context?: HttpContext
): AbortablePromise<SimplePathApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/simple-path/{values}', 'get');
  rb.path('values', params.values, {
    style: 'simple',
    explode: false,
  });

  return waitForResponse<SimplePathApiResponse>(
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
