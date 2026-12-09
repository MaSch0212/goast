import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { SharedTagApiResponse } from '../../models/responses/alpha-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function sharedTag(client: ApiClient, context?: HttpContext): AbortablePromise<SharedTagApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/shared-tag', 'get');

  return waitForResponse<SharedTagApiResponse>(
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
