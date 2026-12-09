import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { AllLocationsApiResponse } from '../../models/responses/params-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation allLocations
 */
export type AllLocationsParams = {
    pathParam: string;
    queryParam?: string;
    xHeaderParam?: string;
    session?: string;
  };

export function allLocations(
  client: ApiClient,
  params: AllLocationsParams,
  context?: HttpContext
): AbortablePromise<AllLocationsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/locations/{pathParam}', 'get');
  rb.path('pathParam', params.pathParam, {});
  rb.query('queryParam', params.queryParam, {});
  rb.header('X-Header-Param', params.xHeaderParam, {});

  return waitForResponse<AllLocationsApiResponse>(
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
