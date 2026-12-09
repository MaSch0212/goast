import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const AND_SECURITY_ROUTE = 'and-security' as const;

const andSecurityResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isAndSecurityRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === AND_SECURITY_ROUTE;
}

export function stubAndSecurity(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof AND_SECURITY_ROUTE,
    typeof andSecurityResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    AND_SECURITY_ROUTE,
    async (request) => {
      throw await response(andSecurityResponder, request);
    }
  );
}

export function andSecurityRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof AND_SECURITY_ROUTE, unknown>)[] {
  return stub.requests.filter(isAndSecurityRequest).map((x) => x.request as StubRequestInfo<typeof AND_SECURITY_ROUTE, unknown>);
}

export function clearAndSecurityRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isAndSecurityRequest);
}
