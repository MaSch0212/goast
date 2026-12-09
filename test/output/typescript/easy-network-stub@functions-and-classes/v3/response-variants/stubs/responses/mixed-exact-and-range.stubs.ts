import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MIXED_EXACT_AND_RANGE_ROUTE = 'mixed-codes' as const;

const mixedExactAndRangeResponder = getStubResponder<{
    200: Thing;
    401: never;
    403: never;
    500: never;
  }>();

function isMixedExactAndRangeRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === MIXED_EXACT_AND_RANGE_ROUTE;
}

export function stubMixedExactAndRange(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof MIXED_EXACT_AND_RANGE_ROUTE,
    typeof mixedExactAndRangeResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    MIXED_EXACT_AND_RANGE_ROUTE,
    async (request) => {
      throw await response(mixedExactAndRangeResponder, request);
    }
  );
}

export function mixedExactAndRangeRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MIXED_EXACT_AND_RANGE_ROUTE, unknown>)[] {
  return stub.requests.filter(isMixedExactAndRangeRequest).map((x) => x.request as StubRequestInfo<typeof MIXED_EXACT_AND_RANGE_ROUTE, unknown>);
}

export function clearMixedExactAndRangeRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMixedExactAndRangeRequest);
}
