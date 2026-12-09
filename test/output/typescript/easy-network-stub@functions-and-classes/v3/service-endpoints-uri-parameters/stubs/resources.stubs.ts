import { checkResourcePermissionRequests, clearCheckResourcePermissionRequests, stubCheckResourcePermission } from './resources/check-resource-permission.stubs';
import { clearGetPermittedResourcesRequests, getPermittedResourcesRequests, stubGetPermittedResources } from './resources/get-permitted-resources.stubs';
import { clearGrantResourcePermissionRequests, grantResourcePermissionRequests, stubGrantResourcePermission } from './resources/grant-resource-permission.stubs';
import { clearListResourcesRequests, listResourcesRequests, stubListResources } from './resources/list-resources.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubListResources`) with an `EasyNetworkStubWrapper`.
 */
export class ResourcesStubs extends EasyNetworkStubBase {
  public get listResourcesRequests(): ReturnType<typeof listResourcesRequests> {
    return listResourcesRequests(this.stubWrapper);
  }
  public get getPermittedResourcesRequests(): ReturnType<typeof getPermittedResourcesRequests> {
    return getPermittedResourcesRequests(this.stubWrapper);
  }
  public get checkResourcePermissionRequests(): ReturnType<typeof checkResourcePermissionRequests> {
    return checkResourcePermissionRequests(this.stubWrapper);
  }
  public get grantResourcePermissionRequests(): ReturnType<typeof grantResourcePermissionRequests> {
    return grantResourcePermissionRequests(this.stubWrapper);
  }

  public stubListResources(response: Parameters<typeof stubListResources>[1]): this {
    stubListResources(this.stubWrapper, response);
    return this;
  }

  public stubGetPermittedResources(response: Parameters<typeof stubGetPermittedResources>[1]): this {
    stubGetPermittedResources(this.stubWrapper, response);
    return this;
  }

  public stubCheckResourcePermission(response: Parameters<typeof stubCheckResourcePermission>[1]): this {
    stubCheckResourcePermission(this.stubWrapper, response);
    return this;
  }

  public stubGrantResourcePermission(response: Parameters<typeof stubGrantResourcePermission>[1]): this {
    stubGrantResourcePermission(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearListResourcesRequests(this.stubWrapper);
    clearGetPermittedResourcesRequests(this.stubWrapper);
    clearCheckResourcePermissionRequests(this.stubWrapper);
    clearGrantResourcePermissionRequests(this.stubWrapper);
    super.reset();
  }
}
