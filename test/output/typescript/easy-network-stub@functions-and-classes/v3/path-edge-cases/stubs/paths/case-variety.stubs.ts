import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const CASE_VARIETY_ROUTE = 'UPPER/Mixed/lower' as const;

const caseVarietyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isCaseVarietyRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === CASE_VARIETY_ROUTE;
}

export function stubCaseVariety(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof CASE_VARIETY_ROUTE,
    typeof caseVarietyResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    CASE_VARIETY_ROUTE,
    async (request) => {
      throw await response(caseVarietyResponder, request);
    }
  );
}

export function caseVarietyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof CASE_VARIETY_ROUTE, unknown>)[] {
  return stub.requests.filter(isCaseVarietyRequest).map((x) => x.request as StubRequestInfo<typeof CASE_VARIETY_ROUTE, unknown>);
}

export function clearCaseVarietyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isCaseVarietyRequest);
}
