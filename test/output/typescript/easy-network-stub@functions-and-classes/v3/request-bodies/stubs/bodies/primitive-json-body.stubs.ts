import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PRIMITIVE_JSON_BODY_ROUTE = 'json-primitive' as const;

const primitiveJsonBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPrimitiveJsonBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === PRIMITIVE_JSON_BODY_ROUTE;
}

export function stubPrimitiveJsonBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    string,
    typeof PRIMITIVE_JSON_BODY_ROUTE,
    typeof primitiveJsonBodyResponder
  >): StubHandle {
  return stub.stub2<string>()(
    'POST',
    PRIMITIVE_JSON_BODY_ROUTE,
    async (request) => {
      throw await response(primitiveJsonBodyResponder, request);
    }
  );
}

export function primitiveJsonBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PRIMITIVE_JSON_BODY_ROUTE, string>)[] {
  return stub.requests.filter(isPrimitiveJsonBodyRequest).map((x) => x.request as StubRequestInfo<typeof PRIMITIVE_JSON_BODY_ROUTE, string>);
}

export function clearPrimitiveJsonBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPrimitiveJsonBodyRequest);
}
