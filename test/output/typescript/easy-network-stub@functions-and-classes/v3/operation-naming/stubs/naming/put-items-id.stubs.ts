import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PUT_ITEMS_ID_ROUTE = 'items/{id:string}' as const;

const putItemsIdResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPutItemsIdRequest(item: StubRequestItem): boolean {
  return item.method === 'PUT' && item.route === PUT_ITEMS_ID_ROUTE;
}

export function stubPutItemsId(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PUT_ITEMS_ID_ROUTE,
    typeof putItemsIdResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'PUT',
    PUT_ITEMS_ID_ROUTE,
    async (request) => {
      throw await response(putItemsIdResponder, request);
    }
  );
}

export function putItemsIdRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PUT_ITEMS_ID_ROUTE, unknown>)[] {
  return stub.requests.filter(isPutItemsIdRequest).map((x) => x.request as StubRequestInfo<typeof PUT_ITEMS_ID_ROUTE, unknown>);
}

export function clearPutItemsIdRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPutItemsIdRequest);
}
