import { EasyNetworkStub } from 'easy-network-stub';

import { InheritanceStubs } from './stubs/inheritance.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { InheritanceStubs } from './stubs/inheritance.stubs';
export { clearInheritsAndAddsRequests, inheritsAndAddsRequests, stubInheritsAndAdds } from './stubs/inheritance/inherits-and-adds.stubs';
export { clearInheritsParamsRequests, inheritsParamsRequests, stubInheritsParams } from './stubs/inheritance/inherits-params.stubs';
export { clearOverridesParamRequests, overridesParamRequests, stubOverridesParam } from './stubs/inheritance/overrides-param.stubs';
export { clearRefParamRequests, refParamRequests, stubRefParam } from './stubs/inheritance/ref-param.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, InheritanceStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _inheritance?: EasyNetworkStubGroup<InheritanceStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get inheritance(): EasyNetworkStubGroup<InheritanceStubs, this> {
    return this._inheritance ??= createEasyNetworkStubGroup(this, this._stubWrapper, InheritanceStubs);
  }

  public resetStubs(): this {
    this._inheritance?.reset();
    return this;
  }
}
