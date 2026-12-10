import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { ProblemDetail } from '../../models/problem-detail';
import type { Report } from '../../models/report';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_REPORT_ROUTE = 'reports/{id:string}' as const;

const getReportResponder = getStubResponder<{
    200: Report;
    401: never;
    403: never;
    404: ProblemDetail;
    500: never;
  }>();

function isGetReportRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_REPORT_ROUTE;
}

export function stubGetReport(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_REPORT_ROUTE,
    typeof getReportResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_REPORT_ROUTE,
    async (request) => {
      throw await response(getReportResponder, request);
    }
  );
}

export function getReportRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_REPORT_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetReportRequest).map((x) => x.request as StubRequestInfo<typeof GET_REPORT_ROUTE, unknown>);
}

export function clearGetReportRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetReportRequest);
}
