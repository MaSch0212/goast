import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { UploadPetPhotoApiResponse } from '../../models/responses/pets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation uploadPetPhoto
 */
export type UploadPetPhotoParams = {
    id: string;
    body: {
      file: Blob;
      caption?: string;
    };
  };

export function uploadPetPhoto(
  client: ApiClient,
  params: UploadPetPhotoParams,
  context?: HttpContext
): AbortablePromise<UploadPetPhotoApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/pets/{id}/photo', 'post');
  rb.path('id', params.id, {});
  rb.body(params.body, 'multipart/form-data');

  return waitForResponse<UploadPetPhotoApiResponse>(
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
