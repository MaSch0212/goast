import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FormBodyApiResponse } from '../../models/responses/bodies-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation formBody
 */
export type FormBodyParams = {
    body: {
      username?: string;
      age?: number;
      subscribed?: boolean;
    };
  };

export function formBody(
  client: ApiClient,
  params: FormBodyParams,
  context?: HttpContext
): AbortablePromise<FormBodyApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/form', 'post');
  rb.body(params.body, 'application/x-www-form-urlencoded');

  return waitForResponse<FormBodyApiResponse>(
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
