import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ParamOnlyPathApiResponse } from '../../models/responses/paths-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation paramOnlyPath
 */
export type ParamOnlyPathParams = {
    id: string;
  };

export function paramOnlyPath(
  client: ApiClient,
  params: ParamOnlyPathParams,
  context?: HttpContext
): AbortablePromise<ParamOnlyPathApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<ParamOnlyPathApiResponse>(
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
