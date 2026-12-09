import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ONE_TAG_ROUTE = 'one-tag' as const;

const oneTagResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOneTagRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === ONE_TAG_ROUTE;
}

export function stubOneTag(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ONE_TAG_ROUTE,
    typeof oneTagResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    ONE_TAG_ROUTE,
    async (request) => {
      throw await response(oneTagResponder, request);
    }
  );
}

export function oneTagRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ONE_TAG_ROUTE, unknown>)[] {
  return stub.requests.filter(isOneTagRequest).map((x) => x.request as StubRequestInfo<typeof ONE_TAG_ROUTE, unknown>);
}

export function clearOneTagRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOneTagRequest);
}
