import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OVERLAP_TEMPLATED_ROUTE = 'overlap/{id:string}' as const;

const overlapTemplatedResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOverlapTemplatedRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === OVERLAP_TEMPLATED_ROUTE;
}

export function stubOverlapTemplated(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof OVERLAP_TEMPLATED_ROUTE,
    typeof overlapTemplatedResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    OVERLAP_TEMPLATED_ROUTE,
    async (request) => {
      throw await response(overlapTemplatedResponder, request);
    }
  );
}

export function overlapTemplatedRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OVERLAP_TEMPLATED_ROUTE, unknown>)[] {
  return stub.requests.filter(isOverlapTemplatedRequest).map((x) => x.request as StubRequestInfo<typeof OVERLAP_TEMPLATED_ROUTE, unknown>);
}

export function clearOverlapTemplatedRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOverlapTemplatedRequest);
}
