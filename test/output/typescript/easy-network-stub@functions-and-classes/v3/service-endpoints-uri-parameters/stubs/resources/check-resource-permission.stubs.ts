import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const CHECK_RESOURCE_PERMISSION_ROUTE = 'resources/{resourceType:string}/{resourceId:string}/{permission:Permission}' as const;

const checkResourcePermissionResponder = getStubResponder<{
    200: boolean;
    401: never;
    403: never;
    500: never;
  }>();

function isCheckResourcePermissionRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === CHECK_RESOURCE_PERMISSION_ROUTE;
}

export function stubCheckResourcePermission(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof CHECK_RESOURCE_PERMISSION_ROUTE,
    typeof checkResourcePermissionResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    CHECK_RESOURCE_PERMISSION_ROUTE,
    async (request) => {
      throw await response(checkResourcePermissionResponder, request);
    }
  );
}

export function checkResourcePermissionRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof CHECK_RESOURCE_PERMISSION_ROUTE, unknown>)[] {
  return stub.requests.filter(isCheckResourcePermissionRequest).map((x) => x.request as StubRequestInfo<typeof CHECK_RESOURCE_PERMISSION_ROUTE, unknown>);
}

export function clearCheckResourcePermissionRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isCheckResourcePermissionRequest);
}
