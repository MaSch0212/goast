import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { WithTildeApiResponse } from '../../models/responses/paths-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function withTilde(client: ApiClient, context?: HttpContext): AbortablePromise<WithTildeApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/with~tilde', 'get');

  return waitForResponse<WithTildeApiResponse>(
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
