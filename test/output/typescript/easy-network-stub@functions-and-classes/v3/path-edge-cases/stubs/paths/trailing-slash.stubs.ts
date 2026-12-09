import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const TRAILING_SLASH_ROUTE = 'trailing/' as const;

const trailingSlashResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isTrailingSlashRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === TRAILING_SLASH_ROUTE;
}

export function stubTrailingSlash(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof TRAILING_SLASH_ROUTE,
    typeof trailingSlashResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    TRAILING_SLASH_ROUTE,
    async (request) => {
      throw await response(trailingSlashResponder, request);
    }
  );
}

export function trailingSlashRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof TRAILING_SLASH_ROUTE, unknown>)[] {
  return stub.requests.filter(isTrailingSlashRequest).map((x) => x.request as StubRequestInfo<typeof TRAILING_SLASH_ROUTE, unknown>);
}

export function clearTrailingSlashRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isTrailingSlashRequest);
}
