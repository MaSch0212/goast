import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { RequiredHeaderApiResponse } from '../../models/responses/headers-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function requiredHeader(client: ApiClient, context?: HttpContext): AbortablePromise<RequiredHeaderApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/required', 'get');

  return waitForResponse<RequiredHeaderApiResponse>(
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
