import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_ITEMS_ID_ROUTE = 'items/{id:string}' as const;

const getItemsIdResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetItemsIdRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_ITEMS_ID_ROUTE;
}

export function stubGetItemsId(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_ITEMS_ID_ROUTE,
    typeof getItemsIdResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_ITEMS_ID_ROUTE,
    async (request) => {
      throw await response(getItemsIdResponder, request);
    }
  );
}

export function getItemsIdRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_ITEMS_ID_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetItemsIdRequest).map((x) => x.request as StubRequestInfo<typeof GET_ITEMS_ID_ROUTE, unknown>);
}

export function clearGetItemsIdRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetItemsIdRequest);
}
