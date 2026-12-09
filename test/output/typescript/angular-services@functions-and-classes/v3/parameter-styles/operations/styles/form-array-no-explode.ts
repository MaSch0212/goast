import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FormArrayNoExplodeApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation formArrayNoExplode
 */
export type FormArrayNoExplodeParams = {
    tags?: (string)[];
  };

export function formArrayNoExplode(
  client: ApiClient,
  params?: FormArrayNoExplodeParams,
  context?: HttpContext
): AbortablePromise<FormArrayNoExplodeApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query-form-array-no-explode', 'get');
  if (params) {
    rb.query('tags', params.tags, {
      style: 'form',
      explode: false,
    });
  }

  return waitForResponse<FormArrayNoExplodeApiResponse>(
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
