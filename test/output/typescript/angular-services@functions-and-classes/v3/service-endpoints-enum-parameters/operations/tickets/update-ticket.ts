import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { UpdateTicketApiResponse } from '../../models/responses/tickets-responses.model';
import type { Ticket } from '../../models/ticket';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation updateTicket
 */
export type UpdateTicketParams = {
    id: string;
    body: Ticket;
  };

export function updateTicket(
  client: ApiClient,
  params: UpdateTicketParams,
  context?: HttpContext
): AbortablePromise<UpdateTicketApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/tickets/{id}', 'put');
  rb.path('id', params.id, {});
  rb.body(params.body, 'application/json');

  return waitForResponse<UpdateTicketApiResponse>(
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
