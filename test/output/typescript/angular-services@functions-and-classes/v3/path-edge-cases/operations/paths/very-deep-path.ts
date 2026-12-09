import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { VeryDeepPathApiResponse } from '../../models/responses/paths-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function veryDeepPath(client: ApiClient, context?: HttpContext): AbortablePromise<VeryDeepPathApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/very/deep/nested/path/with/many/segments/here', 'get');

  return waitForResponse<VeryDeepPathApiResponse>(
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
