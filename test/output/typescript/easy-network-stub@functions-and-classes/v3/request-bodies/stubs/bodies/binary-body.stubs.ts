import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const BINARY_BODY_ROUTE = 'binary' as const;

const binaryBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isBinaryBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === BINARY_BODY_ROUTE;
}

export function stubBinaryBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Blob,
    typeof BINARY_BODY_ROUTE,
    typeof binaryBodyResponder
  >): StubHandle {
  return stub.stub2<Blob>()(
    'POST',
    BINARY_BODY_ROUTE,
    async (request) => {
      throw await response(binaryBodyResponder, request);
    }
  );
}

export function binaryBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof BINARY_BODY_ROUTE, Blob>)[] {
  return stub.requests.filter(isBinaryBodyRequest).map((x) => x.request as StubRequestInfo<typeof BINARY_BODY_ROUTE, Blob>);
}

export function clearBinaryBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isBinaryBodyRequest);
}
