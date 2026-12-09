import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_ITEMS_ID_SUB_ITEMS_SUB_ID_ROUTE = 'items/{id:string}/sub-items/{subId:string}' as const;

const getItemsIdSubItemsSubIdResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetItemsIdSubItemsSubIdRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_ITEMS_ID_SUB_ITEMS_SUB_ID_ROUTE;
}

export function stubGetItemsIdSubItemsSubId(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_ITEMS_ID_SUB_ITEMS_SUB_ID_ROUTE,
    typeof getItemsIdSubItemsSubIdResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_ITEMS_ID_SUB_ITEMS_SUB_ID_ROUTE,
    async (request) => {
      throw await response(getItemsIdSubItemsSubIdResponder, request);
    }
  );
}

export function getItemsIdSubItemsSubIdRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_ITEMS_ID_SUB_ITEMS_SUB_ID_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetItemsIdSubItemsSubIdRequest).map((x) => x.request as StubRequestInfo<typeof GET_ITEMS_ID_SUB_ITEMS_SUB_ID_ROUTE, unknown>);
}

export function clearGetItemsIdSubItemsSubIdRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetItemsIdSubItemsSubIdRequest);
}
