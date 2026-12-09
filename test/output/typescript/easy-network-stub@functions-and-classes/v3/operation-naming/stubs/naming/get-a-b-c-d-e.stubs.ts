import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_A_B_C_D_E_ROUTE = 'a/b/c/d/e' as const;

const getABCDEResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetABCDERequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_A_B_C_D_E_ROUTE;
}

export function stubGetABCDE(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_A_B_C_D_E_ROUTE,
    typeof getABCDEResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_A_B_C_D_E_ROUTE,
    async (request) => {
      throw await response(getABCDEResponder, request);
    }
  );
}

export function getABCDERequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_A_B_C_D_E_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetABCDERequest).map((x) => x.request as StubRequestInfo<typeof GET_A_B_C_D_E_ROUTE, unknown>);
}

export function clearGetABCDERequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetABCDERequest);
}
