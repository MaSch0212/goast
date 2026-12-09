import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FileUploadApiResponse } from '../../models/responses/parameters-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation fileUpload
 */
export type FileUploadParams = {
    file?: unknown;
    description?: unknown;
  };

export function fileUpload(
  client: ApiClient,
  params?: FileUploadParams,
  context?: HttpContext
): AbortablePromise<FileUploadApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/upload', 'post');
  if (params) {
  }

  return waitForResponse<FileUploadApiResponse>(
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
