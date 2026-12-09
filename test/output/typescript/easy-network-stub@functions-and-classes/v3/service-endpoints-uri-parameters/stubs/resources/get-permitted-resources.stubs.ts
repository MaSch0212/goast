import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Resource } from '../../models/resource';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_PERMITTED_RESOURCES_ROUTE = 'resources/{resourceType:string}?{permission?:Permission}&{limit?:number}' as const;

const getPermittedResourcesResponder = getStubResponder<{
    200: (Resource)[];
    401: never;
    403: never;
    500: never;
  }>();

function isGetPermittedResourcesRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_PERMITTED_RESOURCES_ROUTE;
}

export function stubGetPermittedResources(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_PERMITTED_RESOURCES_ROUTE,
    typeof getPermittedResourcesResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_PERMITTED_RESOURCES_ROUTE,
    async (request) => {
      throw await response(getPermittedResourcesResponder, request);
    }
  );
}

export function getPermittedResourcesRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_PERMITTED_RESOURCES_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetPermittedResourcesRequest).map((x) => x.request as StubRequestInfo<typeof GET_PERMITTED_RESOURCES_ROUTE, unknown>);
}

export function clearGetPermittedResourcesRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetPermittedResourcesRequest);
}
