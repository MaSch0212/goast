import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const THREE_PARAMS_ROUTE = 'a/{p1:string}/b/{p2:string}/c/{p3:string}' as const;

const threeParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isThreeParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === THREE_PARAMS_ROUTE;
}

export function stubThreeParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof THREE_PARAMS_ROUTE,
    typeof threeParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    THREE_PARAMS_ROUTE,
    async (request) => {
      throw await response(threeParamsResponder, request);
    }
  );
}

export function threeParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof THREE_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isThreeParamsRequest).map((x) => x.request as StubRequestInfo<typeof THREE_PARAMS_ROUTE, unknown>);
}

export function clearThreeParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isThreeParamsRequest);
}
