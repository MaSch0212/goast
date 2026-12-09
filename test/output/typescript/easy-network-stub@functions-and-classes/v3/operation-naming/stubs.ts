import { EasyNetworkStub } from 'easy-network-stub';

import { NamingStubs } from './stubs/naming.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { NamingStubs } from './stubs/naming.stubs';
export { clearDeleteItemsIdRequests, deleteItemsIdRequests, stubDeleteItemsId } from './stubs/naming/delete-items-id.stubs';
export { clearGetABCDERequests, getABCDERequests, stubGetABCDE } from './stubs/naming/get-a-b-c-d-e.stubs';
export { clearGetItemsIdSubItemsSubIdRequests, getItemsIdSubItemsSubIdRequests, stubGetItemsIdSubItemsSubId } from './stubs/naming/get-items-id-sub-items-sub-id.stubs';
export { clearGetItemsIdRequests, getItemsIdRequests, stubGetItemsId } from './stubs/naming/get-items-id.stubs';
export { clearGetItemsRequests, getItemsRequests, stubGetItems } from './stubs/naming/get-items.stubs';
export { clearGetWithSummaryRequests, getWithSummaryRequests, stubGetWithSummary } from './stubs/naming/get-with-summary.stubs';
export { clearGetRequests, getRequests, stubGet } from './stubs/naming/get.stubs';
export { clearHeadItemsRequests, headItemsRequests, stubHeadItems } from './stubs/naming/head-items.stubs';
export { clearOptionsItemsRequests, optionsItemsRequests, stubOptionsItems } from './stubs/naming/options-items.stubs';
export { clearPatchItemsIdRequests, patchItemsIdRequests, stubPatchItemsId } from './stubs/naming/patch-items-id.stubs';
export { clearPostItemsRequests, postItemsRequests, stubPostItems } from './stubs/naming/post-items.stubs';
export { clearPutItemsIdRequests, putItemsIdRequests, stubPutItemsId } from './stubs/naming/put-items-id.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, NamingStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _naming?: EasyNetworkStubGroup<NamingStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get naming(): EasyNetworkStubGroup<NamingStubs, this> {
    return this._naming ??= createEasyNetworkStubGroup(this, this._stubWrapper, NamingStubs);
  }

  public resetStubs(): this {
    this._naming?.reset();
    return this;
  }
}
