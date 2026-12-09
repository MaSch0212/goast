import { andSecurityRequests, clearAndSecurityRequests, stubAndSecurity } from './service-1/and-security.stubs';
import { clearInheritsSecurityRequests, inheritsSecurityRequests, stubInheritsSecurity } from './service-1/inherits-security.stubs';
import { clearMultiSecurityRequests, multiSecurityRequests, stubMultiSecurity } from './service-1/multi-security.stubs';
import { clearNoSecurityRequests, noSecurityRequests, stubNoSecurity } from './service-1/no-security.stubs';
import { clearOverridesSecurityRequests, overridesSecurityRequests, stubOverridesSecurity } from './service-1/overrides-security.stubs';
import { clearScopedSecurityRequests, scopedSecurityRequests, stubScopedSecurity } from './service-1/scoped-security.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubInheritsSecurity`) with an `EasyNetworkStubWrapper`.
 */
export class Service1Stubs extends EasyNetworkStubBase {
  public get inheritsSecurityRequests(): ReturnType<typeof inheritsSecurityRequests> {
    return inheritsSecurityRequests(this.stubWrapper);
  }
  public get overridesSecurityRequests(): ReturnType<typeof overridesSecurityRequests> {
    return overridesSecurityRequests(this.stubWrapper);
  }
  public get noSecurityRequests(): ReturnType<typeof noSecurityRequests> {
    return noSecurityRequests(this.stubWrapper);
  }
  public get multiSecurityRequests(): ReturnType<typeof multiSecurityRequests> {
    return multiSecurityRequests(this.stubWrapper);
  }
  public get andSecurityRequests(): ReturnType<typeof andSecurityRequests> {
    return andSecurityRequests(this.stubWrapper);
  }
  public get scopedSecurityRequests(): ReturnType<typeof scopedSecurityRequests> {
    return scopedSecurityRequests(this.stubWrapper);
  }

  public stubInheritsSecurity(response: Parameters<typeof stubInheritsSecurity>[1]): this {
    stubInheritsSecurity(this.stubWrapper, response);
    return this;
  }

  public stubOverridesSecurity(response: Parameters<typeof stubOverridesSecurity>[1]): this {
    stubOverridesSecurity(this.stubWrapper, response);
    return this;
  }

  public stubNoSecurity(response: Parameters<typeof stubNoSecurity>[1]): this {
    stubNoSecurity(this.stubWrapper, response);
    return this;
  }

  public stubMultiSecurity(response: Parameters<typeof stubMultiSecurity>[1]): this {
    stubMultiSecurity(this.stubWrapper, response);
    return this;
  }

  public stubAndSecurity(response: Parameters<typeof stubAndSecurity>[1]): this {
    stubAndSecurity(this.stubWrapper, response);
    return this;
  }

  public stubScopedSecurity(response: Parameters<typeof stubScopedSecurity>[1]): this {
    stubScopedSecurity(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearInheritsSecurityRequests(this.stubWrapper);
    clearOverridesSecurityRequests(this.stubWrapper);
    clearNoSecurityRequests(this.stubWrapper);
    clearMultiSecurityRequests(this.stubWrapper);
    clearAndSecurityRequests(this.stubWrapper);
    clearScopedSecurityRequests(this.stubWrapper);
    super.reset();
  }
}
