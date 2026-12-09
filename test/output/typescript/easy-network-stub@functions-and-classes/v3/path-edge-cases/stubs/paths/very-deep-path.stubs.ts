import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const VERY_DEEP_PATH_ROUTE = 'very/deep/nested/path/with/many/segments/here' as const;

const veryDeepPathResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isVeryDeepPathRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === VERY_DEEP_PATH_ROUTE;
}

export function stubVeryDeepPath(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof VERY_DEEP_PATH_ROUTE,
    typeof veryDeepPathResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    VERY_DEEP_PATH_ROUTE,
    async (request) => {
      throw await response(veryDeepPathResponder, request);
    }
  );
}

export function veryDeepPathRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof VERY_DEEP_PATH_ROUTE, unknown>)[] {
  return stub.requests.filter(isVeryDeepPathRequest).map((x) => x.request as StubRequestInfo<typeof VERY_DEEP_PATH_ROUTE, unknown>);
}

export function clearVeryDeepPathRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isVeryDeepPathRequest);
}
