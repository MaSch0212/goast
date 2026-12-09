import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SCOPED_SECURITY_ROUTE = 'scoped' as const;

const scopedSecurityResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isScopedSecurityRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SCOPED_SECURITY_ROUTE;
}

export function stubScopedSecurity(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SCOPED_SECURITY_ROUTE,
    typeof scopedSecurityResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SCOPED_SECURITY_ROUTE,
    async (request) => {
      throw await response(scopedSecurityResponder, request);
    }
  );
}

export function scopedSecurityRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SCOPED_SECURITY_ROUTE, unknown>)[] {
  return stub.requests.filter(isScopedSecurityRequest).map((x) => x.request as StubRequestInfo<typeof SCOPED_SECURITY_ROUTE, unknown>);
}

export function clearScopedSecurityRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isScopedSecurityRequest);
}
