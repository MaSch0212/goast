import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetWidgetApiResponse } from '../../models/responses/widgets-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getWidget
 */
export type GetWidgetParams = {
    id: string;
  };

export function getWidget(
  client: ApiClient,
  params: GetWidgetParams,
  context?: HttpContext
): AbortablePromise<GetWidgetApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/widgets/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<GetWidgetApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        400: 'json',
        401: 'text',
        403: 'text',
        404: 'json',
        500: 'json',
      }
    }
  )
}
