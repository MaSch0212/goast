import { EasyNetworkStub } from 'easy-network-stub';

import { ResourcesStubs } from './stubs/resources.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { ResourcesStubs } from './stubs/resources.stubs';
export { checkResourcePermissionRequests, clearCheckResourcePermissionRequests, stubCheckResourcePermission } from './stubs/resources/check-resource-permission.stubs';
export { clearGetPermittedResourcesRequests, getPermittedResourcesRequests, stubGetPermittedResources } from './stubs/resources/get-permitted-resources.stubs';
export { clearGrantResourcePermissionRequests, grantResourcePermissionRequests, stubGrantResourcePermission } from './stubs/resources/grant-resource-permission.stubs';
export { clearListResourcesRequests, listResourcesRequests, stubListResources } from './stubs/resources/list-resources.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, ResourcesStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _resources?: EasyNetworkStubGroup<ResourcesStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get resources(): EasyNetworkStubGroup<ResourcesStubs, this> {
    return this._resources ??= createEasyNetworkStubGroup(this, this._stubWrapper, ResourcesStubs);
  }

  public resetStubs(): this {
    this._resources?.reset();
    return this;
  }
}
