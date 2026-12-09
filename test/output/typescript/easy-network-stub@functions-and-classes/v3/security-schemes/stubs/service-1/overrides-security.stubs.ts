import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OVERRIDES_SECURITY_ROUTE = 'overrides-security' as const;

const overridesSecurityResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOverridesSecurityRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === OVERRIDES_SECURITY_ROUTE;
}

export function stubOverridesSecurity(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof OVERRIDES_SECURITY_ROUTE,
    typeof overridesSecurityResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    OVERRIDES_SECURITY_ROUTE,
    async (request) => {
      throw await response(overridesSecurityResponder, request);
    }
  );
}

export function overridesSecurityRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OVERRIDES_SECURITY_ROUTE, unknown>)[] {
  return stub.requests.filter(isOverridesSecurityRequest).map((x) => x.request as StubRequestInfo<typeof OVERRIDES_SECURITY_ROUTE, unknown>);
}

export function clearOverridesSecurityRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOverridesSecurityRequest);
}
