import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { HeadersAndBodyApiResponse } from '../../models/responses/headers-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function headersAndBody(client: ApiClient, context?: HttpContext): AbortablePromise<HeadersAndBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/both', 'get');

  return waitForResponse<HeadersAndBodyApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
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
