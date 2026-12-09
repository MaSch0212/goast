import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FormArrayApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation formArray
 */
export type FormArrayParams = {
    tags?: (string)[];
  };

export function formArray(
  client: ApiClient,
  params?: FormArrayParams,
  context?: HttpContext
): AbortablePromise<FormArrayApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query-form-array', 'get');
  if (params) {
    rb.query('tags', params.tags, {
      style: 'form',
      explode: true,
    });
  }

  return waitForResponse<FormArrayApiResponse>(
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
