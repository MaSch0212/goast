import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { DeprecatedParamsApiResponse } from '../../models/responses/deprecation-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation deprecatedParams
 */
export type DeprecatedParamsParams = {
    /**
     * This parameter is deprecated.
     *
     * @deprecated
     */
    withDesc?: string;

    /**
     * @deprecated
     */
    noDesc?: string;

    plain?: string;
  };

export function deprecatedParams(
  client: ApiClient,
  params?: DeprecatedParamsParams,
  context?: HttpContext
): AbortablePromise<DeprecatedParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/deprecated-params', 'get');
  if (params) {
    rb.query('withDesc', params.withDesc, {});
    rb.query('noDesc', params.noDesc, {});
    rb.query('plain', params.plain, {});
  }

  return waitForResponse<DeprecatedParamsApiResponse>(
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
