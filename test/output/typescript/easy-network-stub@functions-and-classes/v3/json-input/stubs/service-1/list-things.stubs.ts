import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const LIST_THINGS_ROUTE = 'things' as const;

const listThingsResponder = getStubResponder<{
    200: (Thing)[];
    401: never;
    403: never;
    500: never;
  }>();

function isListThingsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === LIST_THINGS_ROUTE;
}

export function stubListThings(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof LIST_THINGS_ROUTE,
    typeof listThingsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    LIST_THINGS_ROUTE,
    async (request) => {
      throw await response(listThingsResponder, request);
    }
  );
}

export function listThingsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof LIST_THINGS_ROUTE, unknown>)[] {
  return stub.requests.filter(isListThingsRequest).map((x) => x.request as StubRequestInfo<typeof LIST_THINGS_ROUTE, unknown>);
}

export function clearListThingsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isListThingsRequest);
}
