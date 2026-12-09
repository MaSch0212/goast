import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { NoSecurityApiResponse } from '../../models/responses/service-1-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function noSecurity(client: ApiClient, context?: HttpContext): AbortablePromise<NoSecurityApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/no-security', 'get');

  return waitForResponse<NoSecurityApiResponse>(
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
