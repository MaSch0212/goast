import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_UNDERSCORE_ROUTE = 'with_underscore' as const;

const withUnderscoreResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithUnderscoreRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === WITH_UNDERSCORE_ROUTE;
}

export function stubWithUnderscore(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof WITH_UNDERSCORE_ROUTE,
    typeof withUnderscoreResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    WITH_UNDERSCORE_ROUTE,
    async (request) => {
      throw await response(withUnderscoreResponder, request);
    }
  );
}

export function withUnderscoreRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_UNDERSCORE_ROUTE, unknown>)[] {
  return stub.requests.filter(isWithUnderscoreRequest).map((x) => x.request as StubRequestInfo<typeof WITH_UNDERSCORE_ROUTE, unknown>);
}

export function clearWithUnderscoreRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithUnderscoreRequest);
}
