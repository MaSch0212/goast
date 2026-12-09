import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { PetUpdate } from '../../models/pet-update';
import type { UpdatePetApiResponse } from '../../models/responses/pets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation updatePet
 */
export type UpdatePetParams = {
    id: string;
    body: PetUpdate;
  };

export function updatePet(
  client: ApiClient,
  params: UpdatePetParams,
  context?: HttpContext
): AbortablePromise<UpdatePetApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/pets/{id}', 'put');
  rb.path('id', params.id, {});
  rb.body(params.body, 'application/json');

  return waitForResponse<UpdatePetApiResponse>(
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
