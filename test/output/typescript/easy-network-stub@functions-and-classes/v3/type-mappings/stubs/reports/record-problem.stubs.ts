import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { ProblemDetail } from '../../models/problem-detail';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const RECORD_PROBLEM_ROUTE = 'problems' as const;

const recordProblemResponder = getStubResponder<{
    201: ProblemDetail;
    400: ProblemDetail;
    401: never;
    403: never;
    500: never;
  }>();

function isRecordProblemRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === RECORD_PROBLEM_ROUTE;
}

export function stubRecordProblem(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    ProblemDetail,
    typeof RECORD_PROBLEM_ROUTE,
    typeof recordProblemResponder
  >): StubHandle {
  return stub.stub2<ProblemDetail>()(
    'POST',
    RECORD_PROBLEM_ROUTE,
    async (request) => {
      throw await response(recordProblemResponder, request);
    }
  );
}

export function recordProblemRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof RECORD_PROBLEM_ROUTE, ProblemDetail>)[] {
  return stub.requests.filter(isRecordProblemRequest).map((x) => x.request as StubRequestInfo<typeof RECORD_PROBLEM_ROUTE, ProblemDetail>);
}

export function clearRecordProblemRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRecordProblemRequest);
}
