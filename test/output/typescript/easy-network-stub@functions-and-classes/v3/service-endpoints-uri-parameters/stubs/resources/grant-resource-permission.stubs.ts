import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Resource } from '../../models/resource';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GRANT_RESOURCE_PERMISSION_ROUTE = 'resources/{resourceType:string}/{resourceId:string}/{permission:Permission}?{notify?:boolean}' as const;

const grantResourcePermissionResponder = getStubResponder<{
    204: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGrantResourcePermissionRequest(item: StubRequestItem): boolean {
  return item.method === 'PUT' && item.route === GRANT_RESOURCE_PERMISSION_ROUTE;
}

export function stubGrantResourcePermission(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Resource,
    typeof GRANT_RESOURCE_PERMISSION_ROUTE,
    typeof grantResourcePermissionResponder
  >): StubHandle {
  return stub.stub2<Resource>()(
    'PUT',
    GRANT_RESOURCE_PERMISSION_ROUTE,
    async (request) => {
      throw await response(grantResourcePermissionResponder, request);
    }
  );
}

export function grantResourcePermissionRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GRANT_RESOURCE_PERMISSION_ROUTE, Resource>)[] {
  return stub.requests.filter(isGrantResourcePermissionRequest).map((x) => x.request as StubRequestInfo<typeof GRANT_RESOURCE_PERMISSION_ROUTE, Resource>);
}

export function clearGrantResourcePermissionRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGrantResourcePermissionRequest);
}
