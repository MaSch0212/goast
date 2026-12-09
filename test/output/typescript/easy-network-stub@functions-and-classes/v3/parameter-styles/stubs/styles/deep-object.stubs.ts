import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DEEP_OBJECT_ROUTE = 'query-deep-object?{filter?:{\n  label?: string;\n  count?: number;\n}}' as const;

const deepObjectResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeepObjectRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === DEEP_OBJECT_ROUTE;
}

export function stubDeepObject(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DEEP_OBJECT_ROUTE,
    typeof deepObjectResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    DEEP_OBJECT_ROUTE,
    async (request) => {
      throw await response(deepObjectResponder, request);
    }
  );
}

export function deepObjectRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DEEP_OBJECT_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeepObjectRequest).map((x) => x.request as StubRequestInfo<typeof DEEP_OBJECT_ROUTE, unknown>);
}

export function clearDeepObjectRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeepObjectRequest);
}
