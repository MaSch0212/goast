import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { TagWithSpaceApiResponse } from '../../models/responses/tag-with-space-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function tagWithSpace(client: ApiClient, context?: HttpContext): AbortablePromise<TagWithSpaceApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/tag-with-space', 'get');

  return waitForResponse<TagWithSpaceApiResponse>(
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
