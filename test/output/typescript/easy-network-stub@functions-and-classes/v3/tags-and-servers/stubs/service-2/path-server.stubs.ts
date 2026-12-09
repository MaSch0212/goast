import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PATH_SERVER_ROUTE = 'path-server' as const;

const pathServerResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPathServerRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === PATH_SERVER_ROUTE;
}

export function stubPathServer(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PATH_SERVER_ROUTE,
    typeof pathServerResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    PATH_SERVER_ROUTE,
    async (request) => {
      throw await response(pathServerResponder, request);
    }
  );
}

export function pathServerRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PATH_SERVER_ROUTE, unknown>)[] {
  return stub.requests.filter(isPathServerRequest).map((x) => x.request as StubRequestInfo<typeof PATH_SERVER_ROUTE, unknown>);
}

export function clearPathServerRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPathServerRequest);
}
