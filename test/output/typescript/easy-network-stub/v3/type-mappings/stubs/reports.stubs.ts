import { EasyNetworkStubBase, getStubResponder } from '../utils/easy-network-stub.utils';

import type { ProblemDetail } from '../models/problem-detail';
import type { Report } from '../models/report';
import type { StrictRouteResponseCallback, StubRequestInfo } from '../utils/easy-network-stub.utils';

const getReportResponder = getStubResponder<{
    200: Report;
    401: never;
    403: never;
    404: ProblemDetail;
    500: never;
  }>();

const recordProblemResponder = getStubResponder<{
    201: ProblemDetail;
    400: ProblemDetail;
    401: never;
    403: never;
    500: never;
  }>();

export class ReportsStubs extends EasyNetworkStubBase {
  private static readonly GET_REPORT_PATH = 'reports/{id:string}' as const;
  private static readonly RECORD_PROBLEM_PATH = 'problems' as const;

  private readonly _getReportRequests: (StubRequestInfo<typeof ReportsStubs.GET_REPORT_PATH, unknown>)[] = [];
  private readonly _recordProblemRequests: (StubRequestInfo<typeof ReportsStubs.RECORD_PROBLEM_PATH, ProblemDetail>)[] = [];

  public get getReportRequests(): readonly (StubRequestInfo<typeof ReportsStubs.GET_REPORT_PATH, unknown>)[] {
    return this._getReportRequests;
  }
  public get recordProblemRequests(): readonly (StubRequestInfo<typeof ReportsStubs.RECORD_PROBLEM_PATH, ProblemDetail>)[] {
    return this._recordProblemRequests;
  }

  public stubGetReport(response: StrictRouteResponseCallback<
      unknown,
      typeof ReportsStubs.GET_REPORT_PATH,
      typeof getReportResponder
    >): this {
    this.stubWrapper.stub2<unknown>()(
      'GET',
      ReportsStubs.GET_REPORT_PATH,
      async (request) => {
        if (this.stubWrapper.options.rememberRequests) {
          this._getReportRequests.push(request);
        }
        throw await response(getReportResponder, request);
      }
    );
    return this;
  }

  public stubRecordProblem(response: StrictRouteResponseCallback<
      ProblemDetail,
      typeof ReportsStubs.RECORD_PROBLEM_PATH,
      typeof recordProblemResponder
    >): this {
    this.stubWrapper.stub2<ProblemDetail>()(
      'POST',
      ReportsStubs.RECORD_PROBLEM_PATH,
      async (request) => {
        if (this.stubWrapper.options.rememberRequests) {
          this._recordProblemRequests.push(request);
        }
        throw await response(recordProblemResponder, request);
      }
    );
    return this;
  }

  public override reset(): void {
    this._getReportRequests.length = 0;
    this._recordProblemRequests.length = 0;
    super.reset();
  }
}
