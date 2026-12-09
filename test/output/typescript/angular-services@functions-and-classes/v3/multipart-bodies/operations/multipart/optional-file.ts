import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { OptionalFileApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation optionalFile
 */
export type OptionalFileParams = {
    body: {
      file?: Blob;
    };
  };

export function optionalFile(
  client: ApiClient,
  params: OptionalFileParams,
  context?: HttpContext
): AbortablePromise<OptionalFileApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/optional-file', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<OptionalFileApiResponse>(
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
