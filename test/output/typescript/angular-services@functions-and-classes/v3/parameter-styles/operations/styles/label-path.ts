import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { LabelPathApiResponse } from '../../models/responses/styles-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation labelPath
 */
export type LabelPathParams = {
    values: (string)[];
  };

export function labelPath(
  client: ApiClient,
  params: LabelPathParams,
  context?: HttpContext
): AbortablePromise<LabelPathApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/label-path/{values}', 'get');
  rb.path('values', params.values, {
    style: 'label',
    explode: false,
  });

  return waitForResponse<LabelPathApiResponse>(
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
