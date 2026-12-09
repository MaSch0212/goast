import { clearOpServerRequests, opServerRequests, stubOpServer } from './service-2/op-server.stubs';
import { clearPathServerRequests, pathServerRequests, stubPathServer } from './service-2/path-server.stubs';
import { clearUntaggedRequests, stubUntagged, untaggedRequests } from './service-2/untagged.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubUntagged`) with an `EasyNetworkStubWrapper`.
 */
export class Service2Stubs extends EasyNetworkStubBase {
  public get untaggedRequests(): ReturnType<typeof untaggedRequests> {
    return untaggedRequests(this.stubWrapper);
  }
  public get pathServerRequests(): ReturnType<typeof pathServerRequests> {
    return pathServerRequests(this.stubWrapper);
  }
  public get opServerRequests(): ReturnType<typeof opServerRequests> {
    return opServerRequests(this.stubWrapper);
  }

  public stubUntagged(response: Parameters<typeof stubUntagged>[1]): this {
    stubUntagged(this.stubWrapper, response);
    return this;
  }

  public stubPathServer(response: Parameters<typeof stubPathServer>[1]): this {
    stubPathServer(this.stubWrapper, response);
    return this;
  }

  public stubOpServer(response: Parameters<typeof stubOpServer>[1]): this {
    stubOpServer(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearUntaggedRequests(this.stubWrapper);
    clearPathServerRequests(this.stubWrapper);
    clearOpServerRequests(this.stubWrapper);
    super.reset();
  }
}
