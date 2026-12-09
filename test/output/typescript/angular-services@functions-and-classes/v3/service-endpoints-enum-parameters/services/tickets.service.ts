import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { createTicket } from '../operations/tickets/create-ticket';
import { listTickets } from '../operations/tickets/list-tickets';
import { updateTicket } from '../operations/tickets/update-ticket';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { CreateTicketApiResponse, ListTicketsApiResponse, UpdateTicketApiResponse } from '../models/responses/tickets-responses.model';
import type { CreateTicketParams } from '../operations/tickets/create-ticket';
import type { ListTicketsParams } from '../operations/tickets/list-tickets';
import type { UpdateTicketParams } from '../operations/tickets/update-ticket';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `listTickets`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class TicketsService extends ApiBaseService {
  public listTickets(params: ListTicketsParams, context?: HttpContext): AbortablePromise<ListTicketsApiResponse> {
    return listTickets(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public createTicket(params?: CreateTicketParams, context?: HttpContext): AbortablePromise<CreateTicketApiResponse> {
    return createTicket(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public updateTicket(params: UpdateTicketParams, context?: HttpContext): AbortablePromise<UpdateTicketApiResponse> {
    return updateTicket(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
