import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_DOT_ROUTE = 'with.dot' as const;

const withDotResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithDotRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === WITH_DOT_ROUTE;
}

export function stubWithDot(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof WITH_DOT_ROUTE,
    typeof withDotResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    WITH_DOT_ROUTE,
    async (request) => {
      throw await response(withDotResponder, request);
    }
  );
}

export function withDotRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_DOT_ROUTE, unknown>)[] {
  return stub.requests.filter(isWithDotRequest).map((x) => x.request as StubRequestInfo<typeof WITH_DOT_ROUTE, unknown>);
}

export function clearWithDotRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithDotRequest);
}
