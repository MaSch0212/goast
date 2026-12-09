import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { DeepObjectApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation deepObject
 */
export type DeepObjectParams = {
    filter?: {
      label?: string;
      count?: number;
    };
  };

export function deepObject(
  client: ApiClient,
  params?: DeepObjectParams,
  context?: HttpContext
): AbortablePromise<DeepObjectApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query-deep-object', 'get');
  if (params) {
    rb.query('filter', params.filter, {
      style: 'deepObject',
      explode: true,
    });
  }

  return waitForResponse<DeepObjectApiResponse>(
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
