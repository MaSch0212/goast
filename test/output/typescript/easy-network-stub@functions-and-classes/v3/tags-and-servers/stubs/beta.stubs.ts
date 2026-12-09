import { clearTwoTagsRequests, stubTwoTags, twoTagsRequests } from './alpha/two-tags.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubTwoTags`) with an `EasyNetworkStubWrapper`.
 */
export class BetaStubs extends EasyNetworkStubBase {
  public get twoTagsRequests(): ReturnType<typeof twoTagsRequests> {
    return twoTagsRequests(this.stubWrapper);
  }

  public stubTwoTags(response: Parameters<typeof stubTwoTags>[1]): this {
    stubTwoTags(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearTwoTagsRequests(this.stubWrapper);
    super.reset();
  }
}
