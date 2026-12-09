import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { SuccessAndDefaultApiResponse } from '../../models/responses/responses-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function successAndDefault(client: ApiClient, context?: HttpContext): AbortablePromise<SuccessAndDefaultApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/default', 'get');

  return waitForResponse<SuccessAndDefaultApiResponse>(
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
