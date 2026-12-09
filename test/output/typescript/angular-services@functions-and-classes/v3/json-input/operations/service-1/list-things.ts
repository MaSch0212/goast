import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ListThingsApiResponse } from '../../models/responses/service-1-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function listThings(client: ApiClient, context?: HttpContext): AbortablePromise<ListThingsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/things', 'get');

  return waitForResponse<ListThingsApiResponse>(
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
