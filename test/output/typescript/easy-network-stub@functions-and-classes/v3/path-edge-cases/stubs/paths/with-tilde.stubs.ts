import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_TILDE_ROUTE = 'with~tilde' as const;

const withTildeResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithTildeRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === WITH_TILDE_ROUTE;
}

export function stubWithTilde(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof WITH_TILDE_ROUTE,
    typeof withTildeResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    WITH_TILDE_ROUTE,
    async (request) => {
      throw await response(withTildeResponder, request);
    }
  );
}

export function withTildeRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_TILDE_ROUTE, unknown>)[] {
  return stub.requests.filter(isWithTildeRequest).map((x) => x.request as StubRequestInfo<typeof WITH_TILDE_ROUTE, unknown>);
}

export function clearWithTildeRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithTildeRequest);
}
