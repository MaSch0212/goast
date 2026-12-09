import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { HeaderParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation headerParams
 */
export type HeaderParamsParams = {
    xRequestId: string;
    xOptionalHeader?: string;
  };

export function headerParams(
  client: ApiClient,
  params: HeaderParamsParams,
  context?: HttpContext
): AbortablePromise<HeaderParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/header', 'get');
  rb.header('X-Request-Id', params.xRequestId, {});
  rb.header('X-Optional-Header', params.xOptionalHeader, {});

  return waitForResponse<HeaderParamsApiResponse>(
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
