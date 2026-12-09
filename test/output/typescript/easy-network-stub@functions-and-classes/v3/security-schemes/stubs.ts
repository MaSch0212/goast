import { EasyNetworkStub } from 'easy-network-stub';

import { Service1Stubs } from './stubs/service-1.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { Service1Stubs } from './stubs/service-1.stubs';
export { andSecurityRequests, clearAndSecurityRequests, stubAndSecurity } from './stubs/service-1/and-security.stubs';
export { clearInheritsSecurityRequests, inheritsSecurityRequests, stubInheritsSecurity } from './stubs/service-1/inherits-security.stubs';
export { clearMultiSecurityRequests, multiSecurityRequests, stubMultiSecurity } from './stubs/service-1/multi-security.stubs';
export { clearNoSecurityRequests, noSecurityRequests, stubNoSecurity } from './stubs/service-1/no-security.stubs';
export { clearOverridesSecurityRequests, overridesSecurityRequests, stubOverridesSecurity } from './stubs/service-1/overrides-security.stubs';
export { clearScopedSecurityRequests, scopedSecurityRequests, stubScopedSecurity } from './stubs/service-1/scoped-security.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, Service1Stubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _service1?: EasyNetworkStubGroup<Service1Stubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get service1(): EasyNetworkStubGroup<Service1Stubs, this> {
    return this._service1 ??= createEasyNetworkStubGroup(this, this._stubWrapper, Service1Stubs);
  }

  public resetStubs(): this {
    this._service1?.reset();
    return this;
  }
}
