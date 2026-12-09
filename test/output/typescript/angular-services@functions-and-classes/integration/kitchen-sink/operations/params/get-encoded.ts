import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetEncodedApiResponse } from '../../models/responses/params-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getEncoded
 */
export type GetEncodedParams = {
    value: string;
    raw?: string;
  };

export function getEncoded(
  client: ApiClient,
  params: GetEncodedParams,
  context?: HttpContext
): AbortablePromise<GetEncodedApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/encoded/{value}', 'get');
  rb.path('value', params.value, {});
  rb.query('raw', params.raw, {});

  return waitForResponse<GetEncodedApiResponse>(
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
