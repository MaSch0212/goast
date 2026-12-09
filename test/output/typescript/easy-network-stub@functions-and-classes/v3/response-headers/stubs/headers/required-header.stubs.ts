import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const REQUIRED_HEADER_ROUTE = 'required' as const;

const requiredHeaderResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isRequiredHeaderRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === REQUIRED_HEADER_ROUTE;
}

export function stubRequiredHeader(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof REQUIRED_HEADER_ROUTE,
    typeof requiredHeaderResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    REQUIRED_HEADER_ROUTE,
    async (request) => {
      throw await response(requiredHeaderResponder, request);
    }
  );
}

export function requiredHeaderRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof REQUIRED_HEADER_ROUTE, unknown>)[] {
  return stub.requests.filter(isRequiredHeaderRequest).map((x) => x.request as StubRequestInfo<typeof REQUIRED_HEADER_ROUTE, unknown>);
}

export function clearRequiredHeaderRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRequiredHeaderRequest);
}
