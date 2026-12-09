import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const INHERITS_SECURITY_ROUTE = 'inherits-security' as const;

const inheritsSecurityResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isInheritsSecurityRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === INHERITS_SECURITY_ROUTE;
}

export function stubInheritsSecurity(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof INHERITS_SECURITY_ROUTE,
    typeof inheritsSecurityResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    INHERITS_SECURITY_ROUTE,
    async (request) => {
      throw await response(inheritsSecurityResponder, request);
    }
  );
}

export function inheritsSecurityRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof INHERITS_SECURITY_ROUTE, unknown>)[] {
  return stub.requests.filter(isInheritsSecurityRequest).map((x) => x.request as StubRequestInfo<typeof INHERITS_SECURITY_ROUTE, unknown>);
}

export function clearInheritsSecurityRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isInheritsSecurityRequest);
}
