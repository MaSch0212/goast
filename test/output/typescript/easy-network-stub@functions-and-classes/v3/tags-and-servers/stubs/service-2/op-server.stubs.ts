import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OP_SERVER_ROUTE = 'op-server' as const;

const opServerResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOpServerRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === OP_SERVER_ROUTE;
}

export function stubOpServer(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof OP_SERVER_ROUTE,
    typeof opServerResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    OP_SERVER_ROUTE,
    async (request) => {
      throw await response(opServerResponder, request);
    }
  );
}

export function opServerRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OP_SERVER_ROUTE, unknown>)[] {
  return stub.requests.filter(isOpServerRequest).map((x) => x.request as StubRequestInfo<typeof OP_SERVER_ROUTE, unknown>);
}

export function clearOpServerRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOpServerRequest);
}
