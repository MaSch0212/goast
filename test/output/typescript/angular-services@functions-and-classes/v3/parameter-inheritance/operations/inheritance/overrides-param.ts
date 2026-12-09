import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { OverridesParamApiResponse } from '../../models/responses/inheritance-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation overridesParam
 */
export type OverridesParamParams = {
    id: string;

    /**
     * Overrides the inherited parameter with a different type.
     */
    common?: number;
  };

export function overridesParam(
  client: ApiClient,
  params: OverridesParamParams,
  context?: HttpContext
): AbortablePromise<OverridesParamApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/overridden/{id}', 'get');
  rb.path('id', params.id, {});
  rb.query('common', params.common, {});

  return waitForResponse<OverridesParamApiResponse>(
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
