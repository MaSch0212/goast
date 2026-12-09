import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OPTIONS_ITEMS_ROUTE = 'items' as const;

const optionsItemsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOptionsItemsRequest(item: StubRequestItem): boolean {
  return item.method === 'OPTIONS' && item.route === OPTIONS_ITEMS_ROUTE;
}

export function stubOptionsItems(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof OPTIONS_ITEMS_ROUTE,
    typeof optionsItemsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'OPTIONS',
    OPTIONS_ITEMS_ROUTE,
    async (request) => {
      throw await response(optionsItemsResponder, request);
    }
  );
}

export function optionsItemsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OPTIONS_ITEMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isOptionsItemsRequest).map((x) => x.request as StubRequestInfo<typeof OPTIONS_ITEMS_ROUTE, unknown>);
}

export function clearOptionsItemsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOptionsItemsRequest);
}
