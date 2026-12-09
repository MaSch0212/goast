import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MULTI_SECURITY_ROUTE = 'multi-security' as const;

const multiSecurityResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isMultiSecurityRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === MULTI_SECURITY_ROUTE;
}

export function stubMultiSecurity(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof MULTI_SECURITY_ROUTE,
    typeof multiSecurityResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    MULTI_SECURITY_ROUTE,
    async (request) => {
      throw await response(multiSecurityResponder, request);
    }
  );
}

export function multiSecurityRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MULTI_SECURITY_ROUTE, unknown>)[] {
  return stub.requests.filter(isMultiSecurityRequest).map((x) => x.request as StubRequestInfo<typeof MULTI_SECURITY_ROUTE, unknown>);
}

export function clearMultiSecurityRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMultiSecurityRequest);
}
