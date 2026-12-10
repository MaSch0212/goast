import { EasyNetworkStub } from 'easy-network-stub';

import { ReportsStubs } from './stubs/reports.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { ReportsStubs } from './stubs/reports.stubs';
export { clearGetReportRequests, getReportRequests, stubGetReport } from './stubs/reports/get-report.stubs';
export { clearRecordProblemRequests, recordProblemRequests, stubRecordProblem } from './stubs/reports/record-problem.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, ReportsStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _reports?: EasyNetworkStubGroup<ReportsStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get reports(): EasyNetworkStubGroup<ReportsStubs, this> {
    return this._reports ??= createEasyNetworkStubGroup(this, this._stubWrapper, ReportsStubs);
  }

  public resetStubs(): this {
    this._reports?.reset();
    return this;
  }
}
