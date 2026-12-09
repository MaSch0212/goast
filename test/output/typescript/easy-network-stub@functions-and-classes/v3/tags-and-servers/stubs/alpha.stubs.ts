import { clearOneTagRequests, oneTagRequests, stubOneTag } from './alpha/one-tag.stubs';
import { clearSharedTagRequests, sharedTagRequests, stubSharedTag } from './alpha/shared-tag.stubs';
import { clearTwoTagsRequests, stubTwoTags, twoTagsRequests } from './alpha/two-tags.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubOneTag`) with an `EasyNetworkStubWrapper`.
 */
export class AlphaStubs extends EasyNetworkStubBase {
  public get oneTagRequests(): ReturnType<typeof oneTagRequests> {
    return oneTagRequests(this.stubWrapper);
  }
  public get twoTagsRequests(): ReturnType<typeof twoTagsRequests> {
    return twoTagsRequests(this.stubWrapper);
  }
  public get sharedTagRequests(): ReturnType<typeof sharedTagRequests> {
    return sharedTagRequests(this.stubWrapper);
  }

  public stubOneTag(response: Parameters<typeof stubOneTag>[1]): this {
    stubOneTag(this.stubWrapper, response);
    return this;
  }

  public stubTwoTags(response: Parameters<typeof stubTwoTags>[1]): this {
    stubTwoTags(this.stubWrapper, response);
    return this;
  }

  public stubSharedTag(response: Parameters<typeof stubSharedTag>[1]): this {
    stubSharedTag(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearOneTagRequests(this.stubWrapper);
    clearTwoTagsRequests(this.stubWrapper);
    clearSharedTagRequests(this.stubWrapper);
    super.reset();
  }
}
