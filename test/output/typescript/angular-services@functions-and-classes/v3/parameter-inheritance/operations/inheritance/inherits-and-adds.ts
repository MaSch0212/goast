import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { InheritsAndAddsApiResponse } from '../../models/responses/inheritance-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation inheritsAndAdds
 */
export type InheritsAndAddsParams = {
    id: string;
    common?: string;
    extra?: string;
  };

export function inheritsAndAdds(
  client: ApiClient,
  params: InheritsAndAddsParams,
  context?: HttpContext
): AbortablePromise<InheritsAndAddsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/inherited/{id}', 'post');
  rb.path('id', params.id, {});
  rb.query('common', params.common, {});
  rb.query('extra', params.extra, {});

  return waitForResponse<InheritsAndAddsApiResponse>(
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
