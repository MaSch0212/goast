import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FormObjectApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation formObject
 */
export type FormObjectParams = {
    coordinates?: {
      label?: string;
      count?: number;
    };
  };

export function formObject(
  client: ApiClient,
  params?: FormObjectParams,
  context?: HttpContext
): AbortablePromise<FormObjectApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query-form-object', 'get');
  if (params) {
    rb.query('coordinates', params.coordinates, {
      style: 'form',
      explode: true,
    });
  }

  return waitForResponse<FormObjectApiResponse>(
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
