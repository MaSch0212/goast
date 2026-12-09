import { clearCreateTicketRequests, createTicketRequests, stubCreateTicket } from './tickets/create-ticket.stubs';
import { clearListTicketsRequests, listTicketsRequests, stubListTickets } from './tickets/list-tickets.stubs';
import { clearUpdateTicketRequests, stubUpdateTicket, updateTicketRequests } from './tickets/update-ticket.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubListTickets`) with an `EasyNetworkStubWrapper`.
 */
export class TicketsStubs extends EasyNetworkStubBase {
  public get listTicketsRequests(): ReturnType<typeof listTicketsRequests> {
    return listTicketsRequests(this.stubWrapper);
  }
  public get createTicketRequests(): ReturnType<typeof createTicketRequests> {
    return createTicketRequests(this.stubWrapper);
  }
  public get updateTicketRequests(): ReturnType<typeof updateTicketRequests> {
    return updateTicketRequests(this.stubWrapper);
  }

  public stubListTickets(response: Parameters<typeof stubListTickets>[1]): this {
    stubListTickets(this.stubWrapper, response);
    return this;
  }

  public stubCreateTicket(response: Parameters<typeof stubCreateTicket>[1]): this {
    stubCreateTicket(this.stubWrapper, response);
    return this;
  }

  public stubUpdateTicket(response: Parameters<typeof stubUpdateTicket>[1]): this {
    stubUpdateTicket(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearListTicketsRequests(this.stubWrapper);
    clearCreateTicketRequests(this.stubWrapper);
    clearUpdateTicketRequests(this.stubWrapper);
    super.reset();
  }
}
