import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { UploadBlobApiResponse } from '../../models/responses/blobs-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation uploadBlob
 */
export type UploadBlobParams = {
    body: Blob;
  };

export function uploadBlob(
  client: ApiClient,
  params: UploadBlobParams,
  context?: HttpContext
): AbortablePromise<UploadBlobApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/blobs', 'post');
  rb.body(params.body, 'application/octet-stream');

  return waitForResponse<UploadBlobApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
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
