import { EasyNetworkStub } from 'easy-network-stub';

import { PathsStubs } from './stubs/paths.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { PathsStubs } from './stubs/paths.stubs';
export { caseVarietyRequests, clearCaseVarietyRequests, stubCaseVariety } from './stubs/paths/case-variety.stubs';
export { clearOverlapLiteralRequests, overlapLiteralRequests, stubOverlapLiteral } from './stubs/paths/overlap-literal.stubs';
export { clearOverlapTemplatedRequests, overlapTemplatedRequests, stubOverlapTemplated } from './stubs/paths/overlap-templated.stubs';
export { clearParamOnlyPathRequests, paramOnlyPathRequests, stubParamOnlyPath } from './stubs/paths/param-only-path.stubs';
export { clearThreeParamsRequests, stubThreeParams, threeParamsRequests } from './stubs/paths/three-params.stubs';
export { clearTrailingSlashRequests, stubTrailingSlash, trailingSlashRequests } from './stubs/paths/trailing-slash.stubs';
export { clearVeryDeepPathRequests, stubVeryDeepPath, veryDeepPathRequests } from './stubs/paths/very-deep-path.stubs';
export { clearWithAtRequests, stubWithAt, withAtRequests } from './stubs/paths/with-at.stubs';
export { clearWithColonRequests, stubWithColon, withColonRequests } from './stubs/paths/with-colon.stubs';
export { clearWithDashRequests, stubWithDash, withDashRequests } from './stubs/paths/with-dash.stubs';
export { clearWithDotRequests, stubWithDot, withDotRequests } from './stubs/paths/with-dot.stubs';
export { clearWithTildeRequests, stubWithTilde, withTildeRequests } from './stubs/paths/with-tilde.stubs';
export { clearWithUnderscoreRequests, stubWithUnderscore, withUnderscoreRequests } from './stubs/paths/with-underscore.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, PathsStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _paths?: EasyNetworkStubGroup<PathsStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get paths(): EasyNetworkStubGroup<PathsStubs, this> {
    return this._paths ??= createEasyNetworkStubGroup(this, this._stubWrapper, PathsStubs);
  }

  public resetStubs(): this {
    this._paths?.reset();
    return this;
  }
}
