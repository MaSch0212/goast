import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SIMPLE_HEADER_ROUTE = 'simple-header' as const;

const simpleHeaderResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isSimpleHeaderRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SIMPLE_HEADER_ROUTE;
}

export function stubSimpleHeader(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SIMPLE_HEADER_ROUTE,
    typeof simpleHeaderResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SIMPLE_HEADER_ROUTE,
    async (request) => {
      throw await response(simpleHeaderResponder, request);
    }
  );
}

export function simpleHeaderRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SIMPLE_HEADER_ROUTE, unknown>)[] {
  return stub.requests.filter(isSimpleHeaderRequest).map((x) => x.request as StubRequestInfo<typeof SIMPLE_HEADER_ROUTE, unknown>);
}

export function clearSimpleHeaderRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSimpleHeaderRequest);
}
