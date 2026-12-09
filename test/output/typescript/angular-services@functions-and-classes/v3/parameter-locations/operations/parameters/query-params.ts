import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { QueryParamsApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation queryParams
 */
export type QueryParamsParams = {
    requiredString: string;
    optionalString?: string;
    intWithDefault?: number;
    flag?: boolean;
  };

export function queryParams(
  client: ApiClient,
  params: QueryParamsParams,
  context?: HttpContext
): AbortablePromise<QueryParamsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/query', 'get');
  rb.query('requiredString', params.requiredString, {});
  rb.query('optionalString', params.optionalString, {});
  rb.query('intWithDefault', params.intWithDefault, {});
  rb.query('flag', params.flag, {});

  return waitForResponse<QueryParamsApiResponse>(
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
