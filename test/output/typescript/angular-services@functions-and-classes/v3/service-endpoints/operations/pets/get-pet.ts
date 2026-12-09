import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetPetApiResponse } from '../../models/responses/pets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getPet
 */
export type GetPetParams = {
    id: string;
  };

export function getPet(
  client: ApiClient,
  params: GetPetParams,
  context?: HttpContext
): AbortablePromise<GetPetApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/pets/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<GetPetApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        401: 'text',
        403: 'text',
        404: 'text',
        500: 'text',
      }
    }
  )
}
