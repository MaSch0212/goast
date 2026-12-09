import { EasyNetworkStub } from 'easy-network-stub';

import { TicketsStubs } from './stubs/tickets.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { TicketsStubs } from './stubs/tickets.stubs';
export { clearCreateTicketRequests, createTicketRequests, stubCreateTicket } from './stubs/tickets/create-ticket.stubs';
export { clearListTicketsRequests, listTicketsRequests, stubListTickets } from './stubs/tickets/list-tickets.stubs';
export { clearUpdateTicketRequests, stubUpdateTicket, updateTicketRequests } from './stubs/tickets/update-ticket.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, TicketsStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _tickets?: EasyNetworkStubGroup<TicketsStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get tickets(): EasyNetworkStubGroup<TicketsStubs, this> {
    return this._tickets ??= createEasyNetworkStubGroup(this, this._stubWrapper, TicketsStubs);
  }

  public resetStubs(): this {
    this._tickets?.reset();
    return this;
  }
}
