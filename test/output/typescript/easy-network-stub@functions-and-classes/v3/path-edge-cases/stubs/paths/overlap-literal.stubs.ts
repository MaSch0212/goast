import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OVERLAP_LITERAL_ROUTE = 'overlap/fixed' as const;

const overlapLiteralResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOverlapLiteralRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === OVERLAP_LITERAL_ROUTE;
}

export function stubOverlapLiteral(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof OVERLAP_LITERAL_ROUTE,
    typeof overlapLiteralResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    OVERLAP_LITERAL_ROUTE,
    async (request) => {
      throw await response(overlapLiteralResponder, request);
    }
  );
}

export function overlapLiteralRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OVERLAP_LITERAL_ROUTE, unknown>)[] {
  return stub.requests.filter(isOverlapLiteralRequest).map((x) => x.request as StubRequestInfo<typeof OVERLAP_LITERAL_ROUTE, unknown>);
}

export function clearOverlapLiteralRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOverlapLiteralRequest);
}
