import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DEPRECATED_HEADER_ROUTE = 'deprecated' as const;

const deprecatedHeaderResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeprecatedHeaderRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === DEPRECATED_HEADER_ROUTE;
}

export function stubDeprecatedHeader(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DEPRECATED_HEADER_ROUTE,
    typeof deprecatedHeaderResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    DEPRECATED_HEADER_ROUTE,
    async (request) => {
      throw await response(deprecatedHeaderResponder, request);
    }
  );
}

export function deprecatedHeaderRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DEPRECATED_HEADER_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeprecatedHeaderRequest).map((x) => x.request as StubRequestInfo<typeof DEPRECATED_HEADER_ROUTE, unknown>);
}

export function clearDeprecatedHeaderRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeprecatedHeaderRequest);
}
