import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PATCH_ITEMS_ID_ROUTE = 'items/{id:string}' as const;

const patchItemsIdResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPatchItemsIdRequest(item: StubRequestItem): boolean {
  return item.method === 'PATCH' && item.route === PATCH_ITEMS_ID_ROUTE;
}

export function stubPatchItemsId(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PATCH_ITEMS_ID_ROUTE,
    typeof patchItemsIdResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'PATCH',
    PATCH_ITEMS_ID_ROUTE,
    async (request) => {
      throw await response(patchItemsIdResponder, request);
    }
  );
}

export function patchItemsIdRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PATCH_ITEMS_ID_ROUTE, unknown>)[] {
  return stub.requests.filter(isPatchItemsIdRequest).map((x) => x.request as StubRequestInfo<typeof PATCH_ITEMS_ID_ROUTE, unknown>);
}

export function clearPatchItemsIdRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPatchItemsIdRequest);
}
