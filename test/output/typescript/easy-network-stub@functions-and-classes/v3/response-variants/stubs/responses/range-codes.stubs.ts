import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const RANGE_CODES_ROUTE = 'ranges' as const;

const rangeCodesResponder = getStubResponder<{
    401: never;
    403: never;
    500: never;
  }>();

function isRangeCodesRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === RANGE_CODES_ROUTE;
}

export function stubRangeCodes(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof RANGE_CODES_ROUTE,
    typeof rangeCodesResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    RANGE_CODES_ROUTE,
    async (request) => {
      throw await response(rangeCodesResponder, request);
    }
  );
}

export function rangeCodesRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof RANGE_CODES_ROUTE, unknown>)[] {
  return stub.requests.filter(isRangeCodesRequest).map((x) => x.request as StubRequestInfo<typeof RANGE_CODES_ROUTE, unknown>);
}

export function clearRangeCodesRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRangeCodesRequest);
}
