import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const REF_HEADER_ROUTE = 'ref' as const;

const refHeaderResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isRefHeaderRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === REF_HEADER_ROUTE;
}

export function stubRefHeader(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof REF_HEADER_ROUTE,
    typeof refHeaderResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    REF_HEADER_ROUTE,
    async (request) => {
      throw await response(refHeaderResponder, request);
    }
  );
}

export function refHeaderRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof REF_HEADER_ROUTE, unknown>)[] {
  return stub.requests.filter(isRefHeaderRequest).map((x) => x.request as StubRequestInfo<typeof REF_HEADER_ROUTE, unknown>);
}

export function clearRefHeaderRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRefHeaderRequest);
}
