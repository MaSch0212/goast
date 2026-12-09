import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Ticket } from '../../models/ticket';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const UPDATE_TICKET_ROUTE = 'tickets/{id:string}' as const;

const updateTicketResponder = getStubResponder<{
    204: never;
    401: never;
    403: never;
    500: never;
  }>();

function isUpdateTicketRequest(item: StubRequestItem): boolean {
  return item.method === 'PUT' && item.route === UPDATE_TICKET_ROUTE;
}

export function stubUpdateTicket(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Ticket,
    typeof UPDATE_TICKET_ROUTE,
    typeof updateTicketResponder
  >): StubHandle {
  return stub.stub2<Ticket>()(
    'PUT',
    UPDATE_TICKET_ROUTE,
    async (request) => {
      throw await response(updateTicketResponder, request);
    }
  );
}

export function updateTicketRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof UPDATE_TICKET_ROUTE, Ticket>)[] {
  return stub.requests.filter(isUpdateTicketRequest).map((x) => x.request as StubRequestInfo<typeof UPDATE_TICKET_ROUTE, Ticket>);
}

export function clearUpdateTicketRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isUpdateTicketRequest);
}
