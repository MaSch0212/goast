import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { OpServerApiResponse } from '../../models/responses/service-2-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function opServer(client: ApiClient, context?: HttpContext): AbortablePromise<OpServerApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/op-server', 'get');

  return waitForResponse<OpServerApiResponse>(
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
