import { clearListThingsRequests, listThingsRequests, stubListThings } from './service-1/list-things.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubListThings`) with an `EasyNetworkStubWrapper`.
 */
export class Service1Stubs extends EasyNetworkStubBase {
  public get listThingsRequests(): ReturnType<typeof listThingsRequests> {
    return listThingsRequests(this.stubWrapper);
  }

  public stubListThings(response: Parameters<typeof stubListThings>[1]): this {
    stubListThings(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearListThingsRequests(this.stubWrapper);
    super.reset();
  }
}
