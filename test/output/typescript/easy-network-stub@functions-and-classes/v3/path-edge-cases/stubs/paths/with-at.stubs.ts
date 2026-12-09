import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_AT_ROUTE = 'with@at' as const;

const withAtResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithAtRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === WITH_AT_ROUTE;
}

export function stubWithAt(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof WITH_AT_ROUTE,
    typeof withAtResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    WITH_AT_ROUTE,
    async (request) => {
      throw await response(withAtResponder, request);
    }
  );
}

export function withAtRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_AT_ROUTE, unknown>)[] {
  return stub.requests.filter(isWithAtRequest).map((x) => x.request as StubRequestInfo<typeof WITH_AT_ROUTE, unknown>);
}

export function clearWithAtRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithAtRequest);
}
