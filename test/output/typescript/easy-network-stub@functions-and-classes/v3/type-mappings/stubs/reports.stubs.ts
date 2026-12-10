import { clearGetReportRequests, getReportRequests, stubGetReport } from './reports/get-report.stubs';
import { clearRecordProblemRequests, recordProblemRequests, stubRecordProblem } from './reports/record-problem.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubGetReport`) with an `EasyNetworkStubWrapper`.
 */
export class ReportsStubs extends EasyNetworkStubBase {
  public get getReportRequests(): ReturnType<typeof getReportRequests> {
    return getReportRequests(this.stubWrapper);
  }
  public get recordProblemRequests(): ReturnType<typeof recordProblemRequests> {
    return recordProblemRequests(this.stubWrapper);
  }

  public stubGetReport(response: Parameters<typeof stubGetReport>[1]): this {
    stubGetReport(this.stubWrapper, response);
    return this;
  }

  public stubRecordProblem(response: Parameters<typeof stubRecordProblem>[1]): this {
    stubRecordProblem(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearGetReportRequests(this.stubWrapper);
    clearRecordProblemRequests(this.stubWrapper);
    super.reset();
  }
}
