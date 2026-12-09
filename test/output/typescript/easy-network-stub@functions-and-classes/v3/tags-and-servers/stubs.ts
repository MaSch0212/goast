import { EasyNetworkStub } from 'easy-network-stub';

import { AlphaStubs } from './stubs/alpha.stubs';
import { BetaStubs } from './stubs/beta.stubs';
import { Service2Stubs } from './stubs/service-2.stubs';
import { TagWithSpaceStubs } from './stubs/tag-with-space.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { AlphaStubs } from './stubs/alpha.stubs';
export { clearOneTagRequests, oneTagRequests, stubOneTag } from './stubs/alpha/one-tag.stubs';
export { clearSharedTagRequests, sharedTagRequests, stubSharedTag } from './stubs/alpha/shared-tag.stubs';
export { clearTwoTagsRequests, stubTwoTags, twoTagsRequests } from './stubs/alpha/two-tags.stubs';
export { BetaStubs } from './stubs/beta.stubs';
export { Service2Stubs } from './stubs/service-2.stubs';
export { clearOpServerRequests, opServerRequests, stubOpServer } from './stubs/service-2/op-server.stubs';
export { clearPathServerRequests, pathServerRequests, stubPathServer } from './stubs/service-2/path-server.stubs';
export { clearUntaggedRequests, stubUntagged, untaggedRequests } from './stubs/service-2/untagged.stubs';
export { TagWithSpaceStubs } from './stubs/tag-with-space.stubs';
export { clearTagWithSpaceRequests, stubTagWithSpace, tagWithSpaceRequests } from './stubs/tag-with-space/tag-with-space.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, AlphaStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _alpha?: EasyNetworkStubGroup<AlphaStubs, this>;
  private _service2?: EasyNetworkStubGroup<Service2Stubs, this>;
  private _beta?: EasyNetworkStubGroup<BetaStubs, this>;
  private _tagWithSpace?: EasyNetworkStubGroup<TagWithSpaceStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get alpha(): EasyNetworkStubGroup<AlphaStubs, this> {
    return this._alpha ??= createEasyNetworkStubGroup(this, this._stubWrapper, AlphaStubs);
  }
  public get service2(): EasyNetworkStubGroup<Service2Stubs, this> {
    return this._service2 ??= createEasyNetworkStubGroup(this, this._stubWrapper, Service2Stubs);
  }
  public get beta(): EasyNetworkStubGroup<BetaStubs, this> {
    return this._beta ??= createEasyNetworkStubGroup(this, this._stubWrapper, BetaStubs);
  }
  public get tagWithSpace(): EasyNetworkStubGroup<TagWithSpaceStubs, this> {
    return this._tagWithSpace ??= createEasyNetworkStubGroup(this, this._stubWrapper, TagWithSpaceStubs);
  }

  public resetStubs(): this {
    this._alpha?.reset();
    this._service2?.reset();
    this._beta?.reset();
    this._tagWithSpace?.reset();
    return this;
  }
}
