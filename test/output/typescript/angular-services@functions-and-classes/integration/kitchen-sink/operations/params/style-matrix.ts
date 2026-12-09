import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { StyleMatrixApiResponse } from '../../models/responses/params-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation styleMatrix
 */
export type StyleMatrixParams = {
    formExploded?: (string)[];
    formUnexploded?: (string)[];
    spaceDelimited?: (string)[];
  };

export function styleMatrix(
  client: ApiClient,
  params?: StyleMatrixParams,
  context?: HttpContext
): AbortablePromise<StyleMatrixApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/styles', 'get');
  if (params) {
    rb.query('formExploded', params.formExploded, {
      style: 'form',
      explode: true,
    });
    rb.query('formUnexploded', params.formUnexploded, {
      style: 'form',
      explode: false,
    });
    rb.query('spaceDelimited', params.spaceDelimited, {
      style: 'spaceDelimited',
      explode: false,
    });
  }

  return waitForResponse<StyleMatrixApiResponse>(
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
