import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Resource } from '../../models/resource';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const LIST_RESOURCES_ROUTE = 'resources?{permission:Permission}&{limit?:number}&{tags?:string[]}' as const;

const listResourcesResponder = getStubResponder<{
    200: (Resource)[];
    401: never;
    403: never;
    500: never;
  }>();

function isListResourcesRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === LIST_RESOURCES_ROUTE;
}

export function stubListResources(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof LIST_RESOURCES_ROUTE,
    typeof listResourcesResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    LIST_RESOURCES_ROUTE,
    async (request) => {
      throw await response(listResourcesResponder, request);
    }
  );
}

export function listResourcesRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof LIST_RESOURCES_ROUTE, unknown>)[] {
  return stub.requests.filter(isListResourcesRequest).map((x) => x.request as StubRequestInfo<typeof LIST_RESOURCES_ROUTE, unknown>);
}

export function clearListResourcesRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isListResourcesRequest);
}
