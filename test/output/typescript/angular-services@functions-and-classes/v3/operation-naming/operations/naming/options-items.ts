import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { OptionsItemsApiResponse } from '../../models/responses/naming-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

export function optionsItems(client: ApiClient, context?: HttpContext): AbortablePromise<OptionsItemsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/items', 'options');

  return waitForResponse<OptionsItemsApiResponse>(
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
