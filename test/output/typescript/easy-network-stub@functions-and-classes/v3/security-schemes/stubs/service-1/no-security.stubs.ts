import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const NO_SECURITY_ROUTE = 'no-security' as const;

const noSecurityResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isNoSecurityRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === NO_SECURITY_ROUTE;
}

export function stubNoSecurity(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof NO_SECURITY_ROUTE,
    typeof noSecurityResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    NO_SECURITY_ROUTE,
    async (request) => {
      throw await response(noSecurityResponder, request);
    }
  );
}

export function noSecurityRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof NO_SECURITY_ROUTE, unknown>)[] {
  return stub.requests.filter(isNoSecurityRequest).map((x) => x.request as StubRequestInfo<typeof NO_SECURITY_ROUTE, unknown>);
}

export function clearNoSecurityRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isNoSecurityRequest);
}
