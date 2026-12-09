import { clearTagWithSpaceRequests, stubTagWithSpace, tagWithSpaceRequests } from './tag-with-space/tag-with-space.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubTagWithSpace`) with an `EasyNetworkStubWrapper`.
 */
export class TagWithSpaceStubs extends EasyNetworkStubBase {
  public get tagWithSpaceRequests(): ReturnType<typeof tagWithSpaceRequests> {
    return tagWithSpaceRequests(this.stubWrapper);
  }

  public stubTagWithSpace(response: Parameters<typeof stubTagWithSpace>[1]): this {
    stubTagWithSpace(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearTagWithSpaceRequests(this.stubWrapper);
    super.reset();
  }
}
