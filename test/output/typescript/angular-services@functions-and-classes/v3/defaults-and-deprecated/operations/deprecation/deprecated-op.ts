import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { DeprecatedOpApiResponse } from '../../models/responses/deprecation-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * This operation is deprecated.
 *
 * @deprecated
 */
export function deprecatedOp(client: ApiClient, context?: HttpContext): AbortablePromise<DeprecatedOpApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/deprecated-op', 'get');

  return waitForResponse<DeprecatedOpApiResponse>(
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
