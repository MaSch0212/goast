import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { MultipleFilesApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation multipleFiles
 */
export type MultipleFilesParams = {
    body: {
      files?: (Blob)[];
    };
  };

export function multipleFiles(
  client: ApiClient,
  params: MultipleFilesParams,
  context?: HttpContext
): AbortablePromise<MultipleFilesApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/files', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<MultipleFilesApiResponse>(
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
