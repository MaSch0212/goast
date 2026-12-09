import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_DASH_ROUTE = 'with-dash' as const;

const withDashResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithDashRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === WITH_DASH_ROUTE;
}

export function stubWithDash(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof WITH_DASH_ROUTE,
    typeof withDashResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    WITH_DASH_ROUTE,
    async (request) => {
      throw await response(withDashResponder, request);
    }
  );
}

export function withDashRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_DASH_ROUTE, unknown>)[] {
  return stub.requests.filter(isWithDashRequest).map((x) => x.request as StubRequestInfo<typeof WITH_DASH_ROUTE, unknown>);
}

export function clearWithDashRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithDashRequest);
}
