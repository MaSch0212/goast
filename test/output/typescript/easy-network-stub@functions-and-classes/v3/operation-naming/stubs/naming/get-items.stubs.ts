import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_ITEMS_ROUTE = 'items' as const;

const getItemsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetItemsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_ITEMS_ROUTE;
}

export function stubGetItems(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_ITEMS_ROUTE,
    typeof getItemsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_ITEMS_ROUTE,
    async (request) => {
      throw await response(getItemsResponder, request);
    }
  );
}

export function getItemsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_ITEMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetItemsRequest).map((x) => x.request as StubRequestInfo<typeof GET_ITEMS_ROUTE, unknown>);
}

export function clearGetItemsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetItemsRequest);
}
