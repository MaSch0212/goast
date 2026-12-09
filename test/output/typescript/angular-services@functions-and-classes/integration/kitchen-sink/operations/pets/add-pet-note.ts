import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { AddPetNoteApiResponse } from '../../models/responses/pets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation addPetNote
 */
export type AddPetNoteParams = {
    id: string;
    body: string;
  };

export function addPetNote(
  client: ApiClient,
  params: AddPetNoteParams,
  context?: HttpContext
): AbortablePromise<AddPetNoteApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/pets/{id}/note', 'post');
  rb.path('id', params.id, {});
  rb.body(params.body, 'text/plain');

  return waitForResponse<AddPetNoteApiResponse>(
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
