import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Pet } from '../../models/pet';
import type { CreatePetApiResponse } from '../../models/responses/pets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation createPet
 */
export type CreatePetParams = {
    body: Pet;
  };

export function createPet(
  client: ApiClient,
  params: CreatePetParams,
  context?: HttpContext
): AbortablePromise<CreatePetApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/pets', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<CreatePetApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        400: 'text',
        401: 'text',
        403: 'text',
        500: 'text',
      }
    }
  )
}
