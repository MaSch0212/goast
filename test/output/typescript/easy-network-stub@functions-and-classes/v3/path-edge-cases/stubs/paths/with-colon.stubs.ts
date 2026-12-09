import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_COLON_ROUTE = 'with:colon' as const;

const withColonResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithColonRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === WITH_COLON_ROUTE;
}

export function stubWithColon(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof WITH_COLON_ROUTE,
    typeof withColonResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    WITH_COLON_ROUTE,
    async (request) => {
      throw await response(withColonResponder, request);
    }
  );
}

export function withColonRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_COLON_ROUTE, unknown>)[] {
  return stub.requests.filter(isWithColonRequest).map((x) => x.request as StubRequestInfo<typeof WITH_COLON_ROUTE, unknown>);
}

export function clearWithColonRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithColonRequest);
}
