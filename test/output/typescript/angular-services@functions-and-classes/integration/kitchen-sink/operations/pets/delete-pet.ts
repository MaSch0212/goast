import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { DeletePetApiResponse } from '../../models/responses/pets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation deletePet
 */
export type DeletePetParams = {
    id: string;
  };

export function deletePet(
  client: ApiClient,
  params: DeletePetParams,
  context?: HttpContext
): AbortablePromise<DeletePetApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/pets/{id}', 'delete');
  rb.path('id', params.id, {});

  return waitForResponse<DeletePetApiResponse>(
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
