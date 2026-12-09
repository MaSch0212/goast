import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ErrorCodesApiResponse } from '../../models/responses/responses-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function errorCodes(client: ApiClient, context?: HttpContext): AbortablePromise<ErrorCodesApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/errors', 'get');

  return waitForResponse<ErrorCodesApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        400: 'json',
        401: 'json',
        403: 'text',
        404: 'json',
        500: 'json',
      }
    }
  )
}
