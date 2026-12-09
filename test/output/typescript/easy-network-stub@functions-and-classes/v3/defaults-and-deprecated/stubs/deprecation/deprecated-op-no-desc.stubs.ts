import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DEPRECATED_OP_NO_DESC_ROUTE = 'deprecated-op-no-desc' as const;

const deprecatedOpNoDescResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeprecatedOpNoDescRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === DEPRECATED_OP_NO_DESC_ROUTE;
}

export function stubDeprecatedOpNoDesc(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DEPRECATED_OP_NO_DESC_ROUTE,
    typeof deprecatedOpNoDescResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    DEPRECATED_OP_NO_DESC_ROUTE,
    async (request) => {
      throw await response(deprecatedOpNoDescResponder, request);
    }
  );
}

export function deprecatedOpNoDescRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DEPRECATED_OP_NO_DESC_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeprecatedOpNoDescRequest).map((x) => x.request as StubRequestInfo<typeof DEPRECATED_OP_NO_DESC_ROUTE, unknown>);
}

export function clearDeprecatedOpNoDescRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeprecatedOpNoDescRequest);
}
