import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { SpaceDelimitedApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation spaceDelimited
 */
export type SpaceDelimitedParams = {
    tags?: (string)[];
  };

export function spaceDelimited(
  client: ApiClient,
  params?: SpaceDelimitedParams,
  context?: HttpContext
): AbortablePromise<SpaceDelimitedApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query-space-delimited', 'get');
  if (params) {
    rb.query('tags', params.tags, {
      style: 'spaceDelimited',
      explode: false,
    });
  }

  return waitForResponse<SpaceDelimitedApiResponse>(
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
