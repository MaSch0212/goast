import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DEPRECATED_OP_ROUTE = 'deprecated-op' as const;

const deprecatedOpResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeprecatedOpRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === DEPRECATED_OP_ROUTE;
}

export function stubDeprecatedOp(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DEPRECATED_OP_ROUTE,
    typeof deprecatedOpResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    DEPRECATED_OP_ROUTE,
    async (request) => {
      throw await response(deprecatedOpResponder, request);
    }
  );
}

export function deprecatedOpRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DEPRECATED_OP_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeprecatedOpRequest).map((x) => x.request as StubRequestInfo<typeof DEPRECATED_OP_ROUTE, unknown>);
}

export function clearDeprecatedOpRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeprecatedOpRequest);
}
