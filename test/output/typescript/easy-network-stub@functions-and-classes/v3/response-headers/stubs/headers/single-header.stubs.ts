import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SINGLE_HEADER_ROUTE = 'one' as const;

const singleHeaderResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isSingleHeaderRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SINGLE_HEADER_ROUTE;
}

export function stubSingleHeader(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SINGLE_HEADER_ROUTE,
    typeof singleHeaderResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SINGLE_HEADER_ROUTE,
    async (request) => {
      throw await response(singleHeaderResponder, request);
    }
  );
}

export function singleHeaderRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SINGLE_HEADER_ROUTE, unknown>)[] {
  return stub.requests.filter(isSingleHeaderRequest).map((x) => x.request as StubRequestInfo<typeof SINGLE_HEADER_ROUTE, unknown>);
}

export function clearSingleHeaderRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSingleHeaderRequest);
}
