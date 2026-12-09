import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { NestedObjectPartApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation nestedObjectPart
 */
export type NestedObjectPartParams = {
    body: {
      metadata?: {
        author?: string;
        version?: number;
      };
    };
  };

export function nestedObjectPart(
  client: ApiClient,
  params: NestedObjectPartParams,
  context?: HttpContext
): AbortablePromise<NestedObjectPartApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/nested', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<NestedObjectPartApiResponse>(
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
