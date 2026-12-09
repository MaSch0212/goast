import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { MixedExactAndRangeApiResponse } from '../../models/responses/responses-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function mixedExactAndRange(client: ApiClient, context?: HttpContext): AbortablePromise<MixedExactAndRangeApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/mixed-codes', 'get');

  return waitForResponse<MixedExactAndRangeApiResponse>(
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
