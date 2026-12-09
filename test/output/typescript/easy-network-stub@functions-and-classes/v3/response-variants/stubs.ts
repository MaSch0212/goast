import { EasyNetworkStub } from 'easy-network-stub';

import { ResponsesStubs } from './stubs/responses.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { ResponsesStubs } from './stubs/responses.stubs';
export { arrayResponseRequests, clearArrayResponseRequests, stubArrayResponse } from './stubs/responses/array-response.stubs';
export { clearEmptyBody200Requests, emptyBody200Requests, stubEmptyBody200 } from './stubs/responses/empty-body-200.stubs';
export { clearErrorCodesRequests, errorCodesRequests, stubErrorCodes } from './stubs/responses/error-codes.stubs';
export { clearMixedExactAndRangeRequests, mixedExactAndRangeRequests, stubMixedExactAndRange } from './stubs/responses/mixed-exact-and-range.stubs';
export { clearMultiContentResponseRequests, multiContentResponseRequests, stubMultiContentResponse } from './stubs/responses/multi-content-response.stubs';
export { clearNoContentRequests, noContentRequests, stubNoContent } from './stubs/responses/no-content.stubs';
export { clearOnlyDefaultRequests, onlyDefaultRequests, stubOnlyDefault } from './stubs/responses/only-default.stubs';
export { clearPrimitiveResponseRequests, primitiveResponseRequests, stubPrimitiveResponse } from './stubs/responses/primitive-response.stubs';
export { clearRangeCodesRequests, rangeCodesRequests, stubRangeCodes } from './stubs/responses/range-codes.stubs';
export { clearRefResponseRequests, refResponseRequests, stubRefResponse } from './stubs/responses/ref-response.stubs';
export { clearSuccessAndDefaultRequests, stubSuccessAndDefault, successAndDefaultRequests } from './stubs/responses/success-and-default.stubs';
export { clearTwoSuccessCodesRequests, stubTwoSuccessCodes, twoSuccessCodesRequests } from './stubs/responses/two-success-codes.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, ResponsesStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _responses?: EasyNetworkStubGroup<ResponsesStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get responses(): EasyNetworkStubGroup<ResponsesStubs, this> {
    return this._responses ??= createEasyNetworkStubGroup(this, this._stubWrapper, ResponsesStubs);
  }

  public resetStubs(): this {
    this._responses?.reset();
    return this;
  }
}
