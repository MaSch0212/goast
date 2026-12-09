import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PRIMITIVE_RESPONSE_ROUTE = 'primitive' as const;

const primitiveResponseResponder = getStubResponder<{
    200: string;
    401: never;
    403: never;
    500: never;
  }>();

function isPrimitiveResponseRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === PRIMITIVE_RESPONSE_ROUTE;
}

export function stubPrimitiveResponse(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PRIMITIVE_RESPONSE_ROUTE,
    typeof primitiveResponseResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    PRIMITIVE_RESPONSE_ROUTE,
    async (request) => {
      throw await response(primitiveResponseResponder, request);
    }
  );
}

export function primitiveResponseRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PRIMITIVE_RESPONSE_ROUTE, unknown>)[] {
  return stub.requests.filter(isPrimitiveResponseRequest).map((x) => x.request as StubRequestInfo<typeof PRIMITIVE_RESPONSE_ROUTE, unknown>);
}

export function clearPrimitiveResponseRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPrimitiveResponseRequest);
}
