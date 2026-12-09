import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ParamSchema } from '../../models/param-schema';
import type { DescribedParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation describedParams
 */
export type DescribedParamsParams = {
    /**
     * A parameter with a description.
     */
    withDescription?: string;

    withoutDescription?: string;
    withExample?: string;
    withRefSchema?: ParamSchema;
  };

export function describedParams(
  client: ApiClient,
  params?: DescribedParamsParams,
  context?: HttpContext
): AbortablePromise<DescribedParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/described', 'get');
  if (params) {
    rb.query('withDescription', params.withDescription, {});
    rb.query('withoutDescription', params.withoutDescription, {});
    rb.query('withExample', params.withExample, {});
    rb.query('withRefSchema', params.withRefSchema, {});
  }

  return waitForResponse<DescribedParamsApiResponse>(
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
