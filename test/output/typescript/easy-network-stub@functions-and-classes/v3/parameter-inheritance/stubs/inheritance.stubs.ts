import { clearInheritsAndAddsRequests, inheritsAndAddsRequests, stubInheritsAndAdds } from './inheritance/inherits-and-adds.stubs';
import { clearInheritsParamsRequests, inheritsParamsRequests, stubInheritsParams } from './inheritance/inherits-params.stubs';
import { clearOverridesParamRequests, overridesParamRequests, stubOverridesParam } from './inheritance/overrides-param.stubs';
import { clearRefParamRequests, refParamRequests, stubRefParam } from './inheritance/ref-param.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubInheritsParams`) with an `EasyNetworkStubWrapper`.
 */
export class InheritanceStubs extends EasyNetworkStubBase {
  public get inheritsParamsRequests(): ReturnType<typeof inheritsParamsRequests> {
    return inheritsParamsRequests(this.stubWrapper);
  }
  public get inheritsAndAddsRequests(): ReturnType<typeof inheritsAndAddsRequests> {
    return inheritsAndAddsRequests(this.stubWrapper);
  }
  public get overridesParamRequests(): ReturnType<typeof overridesParamRequests> {
    return overridesParamRequests(this.stubWrapper);
  }
  public get refParamRequests(): ReturnType<typeof refParamRequests> {
    return refParamRequests(this.stubWrapper);
  }

  public stubInheritsParams(response: Parameters<typeof stubInheritsParams>[1]): this {
    stubInheritsParams(this.stubWrapper, response);
    return this;
  }

  public stubInheritsAndAdds(response: Parameters<typeof stubInheritsAndAdds>[1]): this {
    stubInheritsAndAdds(this.stubWrapper, response);
    return this;
  }

  public stubOverridesParam(response: Parameters<typeof stubOverridesParam>[1]): this {
    stubOverridesParam(this.stubWrapper, response);
    return this;
  }

  public stubRefParam(response: Parameters<typeof stubRefParam>[1]): this {
    stubRefParam(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearInheritsParamsRequests(this.stubWrapper);
    clearInheritsAndAddsRequests(this.stubWrapper);
    clearOverridesParamRequests(this.stubWrapper);
    clearRefParamRequests(this.stubWrapper);
    super.reset();
  }
}
