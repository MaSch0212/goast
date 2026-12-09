import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const HEAD_ITEMS_ROUTE = 'items' as const;

const headItemsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isHeadItemsRequest(item: StubRequestItem): boolean {
  return item.method === 'HEAD' && item.route === HEAD_ITEMS_ROUTE;
}

export function stubHeadItems(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof HEAD_ITEMS_ROUTE,
    typeof headItemsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'HEAD',
    HEAD_ITEMS_ROUTE,
    async (request) => {
      throw await response(headItemsResponder, request);
    }
  );
}

export function headItemsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof HEAD_ITEMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isHeadItemsRequest).map((x) => x.request as StubRequestInfo<typeof HEAD_ITEMS_ROUTE, unknown>);
}

export function clearHeadItemsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isHeadItemsRequest);
}
