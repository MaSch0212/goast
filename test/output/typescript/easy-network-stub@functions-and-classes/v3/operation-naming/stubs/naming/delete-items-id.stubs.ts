import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DELETE_ITEMS_ID_ROUTE = 'items/{id:string}' as const;

const deleteItemsIdResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeleteItemsIdRequest(item: StubRequestItem): boolean {
  return item.method === 'DELETE' && item.route === DELETE_ITEMS_ID_ROUTE;
}

export function stubDeleteItemsId(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DELETE_ITEMS_ID_ROUTE,
    typeof deleteItemsIdResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'DELETE',
    DELETE_ITEMS_ID_ROUTE,
    async (request) => {
      throw await response(deleteItemsIdResponder, request);
    }
  );
}

export function deleteItemsIdRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DELETE_ITEMS_ID_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeleteItemsIdRequest).map((x) => x.request as StubRequestInfo<typeof DELETE_ITEMS_ID_ROUTE, unknown>);
}

export function clearDeleteItemsIdRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeleteItemsIdRequest);
}
