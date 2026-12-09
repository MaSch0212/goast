import { EasyNetworkStub } from 'easy-network-stub';

import { ParametersStubs } from './stubs/parameters.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { ParametersStubs } from './stubs/parameters.stubs';
export { allowEmptyValueParamRequests, clearAllowEmptyValueParamRequests, stubAllowEmptyValueParam } from './stubs/parameters/allow-empty-value-param.stubs';
export { clearCookieParamsRequests, cookieParamsRequests, stubCookieParams } from './stubs/parameters/cookie-params.stubs';
export { clearDescribedParamsRequests, describedParamsRequests, stubDescribedParams } from './stubs/parameters/described-params.stubs';
export { clearHeaderParamsRequests, headerParamsRequests, stubHeaderParams } from './stubs/parameters/header-params.stubs';
export { clearMixedParamsRequests, mixedParamsRequests, stubMixedParams } from './stubs/parameters/mixed-params.stubs';
export { clearQueryParamsRequests, queryParamsRequests, stubQueryParams } from './stubs/parameters/query-params.stubs';
export { clearReservedCharParamRequests, reservedCharParamRequests, stubReservedCharParam } from './stubs/parameters/reserved-char-param.stubs';
export { clearTwoPathParamsRequests, stubTwoPathParams, twoPathParamsRequests } from './stubs/parameters/two-path-params.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, ParametersStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _parameters?: EasyNetworkStubGroup<ParametersStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get parameters(): EasyNetworkStubGroup<ParametersStubs, this> {
    return this._parameters ??= createEasyNetworkStubGroup(this, this._stubWrapper, ParametersStubs);
  }

  public resetStubs(): this {
    this._parameters?.reset();
    return this;
  }
}
