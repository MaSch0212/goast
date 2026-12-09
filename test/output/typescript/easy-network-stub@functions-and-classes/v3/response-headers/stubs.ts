import { EasyNetworkStub } from 'easy-network-stub';

import { HeadersStubs } from './stubs/headers.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { HeadersStubs } from './stubs/headers.stubs';
export { clearDeprecatedHeaderRequests, deprecatedHeaderRequests, stubDeprecatedHeader } from './stubs/headers/deprecated-header.stubs';
export { clearHeadersAndBodyRequests, headersAndBodyRequests, stubHeadersAndBody } from './stubs/headers/headers-and-body.stubs';
export { clearHeadersOnNoContentRequests, headersOnNoContentRequests, stubHeadersOnNoContent } from './stubs/headers/headers-on-no-content.stubs';
export { clearMultipleHeadersRequests, multipleHeadersRequests, stubMultipleHeaders } from './stubs/headers/multiple-headers.stubs';
export { clearRefHeaderRequests, refHeaderRequests, stubRefHeader } from './stubs/headers/ref-header.stubs';
export { clearRequiredHeaderRequests, requiredHeaderRequests, stubRequiredHeader } from './stubs/headers/required-header.stubs';
export { clearSingleHeaderRequests, singleHeaderRequests, stubSingleHeader } from './stubs/headers/single-header.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, HeadersStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _headers?: EasyNetworkStubGroup<HeadersStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get headers(): EasyNetworkStubGroup<HeadersStubs, this> {
    return this._headers ??= createEasyNetworkStubGroup(this, this._stubWrapper, HeadersStubs);
  }

  public resetStubs(): this {
    this._headers?.reset();
    return this;
  }
}
