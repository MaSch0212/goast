import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { SingleFileApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation singleFile
 */
export type SingleFileParams = {
    body: {
      file: Blob;
    };
  };

export function singleFile(
  client: ApiClient,
  params: SingleFileParams,
  context?: HttpContext
): AbortablePromise<SingleFileApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/file', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<SingleFileApiResponse>(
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
