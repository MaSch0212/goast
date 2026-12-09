import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { FileAndFieldsApiResponse } from '../../models/responses/multipart-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation fileAndFields
 */
export type FileAndFieldsParams = {
    body: {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    };
  };

export function fileAndFields(
  client: ApiClient,
  params: FileAndFieldsParams,
  context?: HttpContext
): AbortablePromise<FileAndFieldsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/mixed', 'post');
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<FileAndFieldsApiResponse>(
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
