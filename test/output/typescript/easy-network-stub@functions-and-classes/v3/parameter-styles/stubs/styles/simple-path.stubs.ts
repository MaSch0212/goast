import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SIMPLE_PATH_ROUTE = 'simple-path/{values:string[]}' as const;

const simplePathResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isSimplePathRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SIMPLE_PATH_ROUTE;
}

export function stubSimplePath(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SIMPLE_PATH_ROUTE,
    typeof simplePathResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SIMPLE_PATH_ROUTE,
    async (request) => {
      throw await response(simplePathResponder, request);
    }
  );
}

export function simplePathRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SIMPLE_PATH_ROUTE, unknown>)[] {
  return stub.requests.filter(isSimplePathRequest).map((x) => x.request as StubRequestInfo<typeof SIMPLE_PATH_ROUTE, unknown>);
}

export function clearSimplePathRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSimplePathRequest);
}
