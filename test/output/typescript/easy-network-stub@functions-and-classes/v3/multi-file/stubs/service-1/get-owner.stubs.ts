import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Owner } from '../../models/owner';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_OWNER_ROUTE = 'owners/{id:string}' as const;

const getOwnerResponder = getStubResponder<{
    200: Owner;
    401: never;
    403: never;
    500: never;
  }>();

function isGetOwnerRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_OWNER_ROUTE;
}

export function stubGetOwner(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_OWNER_ROUTE,
    typeof getOwnerResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_OWNER_ROUTE,
    async (request) => {
      throw await response(getOwnerResponder, request);
    }
  );
}

export function getOwnerRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_OWNER_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetOwnerRequest).map((x) => x.request as StubRequestInfo<typeof GET_OWNER_ROUTE, unknown>);
}

export function clearGetOwnerRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetOwnerRequest);
}
