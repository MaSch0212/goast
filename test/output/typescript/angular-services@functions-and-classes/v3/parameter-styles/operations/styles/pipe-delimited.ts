import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { PipeDelimitedApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation pipeDelimited
 */
export type PipeDelimitedParams = {
    tags?: (string)[];
  };

export function pipeDelimited(
  client: ApiClient,
  params?: PipeDelimitedParams,
  context?: HttpContext
): AbortablePromise<PipeDelimitedApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query-pipe-delimited', 'get');
  if (params) {
    rb.query('tags', params.tags, {
      style: 'pipeDelimited',
      explode: false,
    });
  }

  return waitForResponse<PipeDelimitedApiResponse>(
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
