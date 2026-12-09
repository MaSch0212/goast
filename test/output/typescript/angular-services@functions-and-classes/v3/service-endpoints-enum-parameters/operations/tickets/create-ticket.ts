import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { CreateTicketApiResponse } from '../../models/responses/tickets-responses.model';
import type { Ticket } from '../../models/ticket';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation createTicket
 */
export type CreateTicketParams = {
    body?: Ticket;
  };

export function createTicket(
  client: ApiClient,
  params?: CreateTicketParams,
  context?: HttpContext
): AbortablePromise<CreateTicketApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/tickets', 'post');
  if (params) {
    rb.body(params.body, 'application/json');
  }

  return waitForResponse<CreateTicketApiResponse>(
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
