import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const POST_ITEMS_ROUTE = 'items' as const;

const postItemsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPostItemsRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === POST_ITEMS_ROUTE;
}

export function stubPostItems(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof POST_ITEMS_ROUTE,
    typeof postItemsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'POST',
    POST_ITEMS_ROUTE,
    async (request) => {
      throw await response(postItemsResponder, request);
    }
  );
}

export function postItemsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof POST_ITEMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isPostItemsRequest).map((x) => x.request as StubRequestInfo<typeof POST_ITEMS_ROUTE, unknown>);
}

export function clearPostItemsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPostItemsRequest);
}
