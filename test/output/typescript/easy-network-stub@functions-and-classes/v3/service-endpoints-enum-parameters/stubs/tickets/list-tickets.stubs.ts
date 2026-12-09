import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Ticket } from '../../models/ticket';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const LIST_TICKETS_ROUTE = 'tickets?{statuses:Status[]}&{priorities?:Priority[]}&{priority?:Priority}&{ids?:string[]}' as const;

const listTicketsResponder = getStubResponder<{
    200: (Ticket)[];
    401: never;
    403: never;
    500: never;
  }>();

function isListTicketsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === LIST_TICKETS_ROUTE;
}

export function stubListTickets(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof LIST_TICKETS_ROUTE,
    typeof listTicketsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    LIST_TICKETS_ROUTE,
    async (request) => {
      throw await response(listTicketsResponder, request);
    }
  );
}

export function listTicketsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof LIST_TICKETS_ROUTE, unknown>)[] {
  return stub.requests.filter(isListTicketsRequest).map((x) => x.request as StubRequestInfo<typeof LIST_TICKETS_ROUTE, unknown>);
}

export function clearListTicketsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isListTicketsRequest);
}
