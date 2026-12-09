import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Ticket } from '../../models/ticket';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const CREATE_TICKET_ROUTE = 'tickets' as const;

const createTicketResponder = getStubResponder<{
    201: Ticket;
    401: never;
    403: never;
    500: never;
  }>();

function isCreateTicketRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === CREATE_TICKET_ROUTE;
}

export function stubCreateTicket(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Ticket,
    typeof CREATE_TICKET_ROUTE,
    typeof createTicketResponder
  >): StubHandle {
  return stub.stub2<Ticket>()(
    'POST',
    CREATE_TICKET_ROUTE,
    async (request) => {
      throw await response(createTicketResponder, request);
    }
  );
}

export function createTicketRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof CREATE_TICKET_ROUTE, Ticket>)[] {
  return stub.requests.filter(isCreateTicketRequest).map((x) => x.request as StubRequestInfo<typeof CREATE_TICKET_ROUTE, Ticket>);
}

export function clearCreateTicketRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isCreateTicketRequest);
}
