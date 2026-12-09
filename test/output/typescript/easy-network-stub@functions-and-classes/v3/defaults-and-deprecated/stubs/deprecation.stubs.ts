import { clearDeprecatedOpNoDescRequests, deprecatedOpNoDescRequests, stubDeprecatedOpNoDesc } from './deprecation/deprecated-op-no-desc.stubs';
import { clearDeprecatedOpRequests, deprecatedOpRequests, stubDeprecatedOp } from './deprecation/deprecated-op.stubs';
import { clearDeprecatedParamsRequests, deprecatedParamsRequests, stubDeprecatedParams } from './deprecation/deprecated-params.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubDeprecatedOp`) with an `EasyNetworkStubWrapper`.
 */
export class DeprecationStubs extends EasyNetworkStubBase {
  public get deprecatedOpRequests(): ReturnType<typeof deprecatedOpRequests> {
    return deprecatedOpRequests(this.stubWrapper);
  }
  public get deprecatedOpNoDescRequests(): ReturnType<typeof deprecatedOpNoDescRequests> {
    return deprecatedOpNoDescRequests(this.stubWrapper);
  }
  public get deprecatedParamsRequests(): ReturnType<typeof deprecatedParamsRequests> {
    return deprecatedParamsRequests(this.stubWrapper);
  }

  public stubDeprecatedOp(response: Parameters<typeof stubDeprecatedOp>[1]): this {
    stubDeprecatedOp(this.stubWrapper, response);
    return this;
  }

  public stubDeprecatedOpNoDesc(response: Parameters<typeof stubDeprecatedOpNoDesc>[1]): this {
    stubDeprecatedOpNoDesc(this.stubWrapper, response);
    return this;
  }

  public stubDeprecatedParams(response: Parameters<typeof stubDeprecatedParams>[1]): this {
    stubDeprecatedParams(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearDeprecatedOpRequests(this.stubWrapper);
    clearDeprecatedOpNoDescRequests(this.stubWrapper);
    clearDeprecatedParamsRequests(this.stubWrapper);
    super.reset();
  }
}
