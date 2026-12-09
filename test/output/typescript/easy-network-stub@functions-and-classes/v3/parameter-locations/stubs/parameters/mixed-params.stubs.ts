import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MIXED_PARAMS_ROUTE = 'mixed/{id:string}?{filter?:string}' as const;

const mixedParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isMixedParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === MIXED_PARAMS_ROUTE;
}

export function stubMixedParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof MIXED_PARAMS_ROUTE,
    typeof mixedParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    MIXED_PARAMS_ROUTE,
    async (request) => {
      throw await response(mixedParamsResponder, request);
    }
  );
}

export function mixedParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MIXED_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isMixedParamsRequest).map((x) => x.request as StubRequestInfo<typeof MIXED_PARAMS_ROUTE, unknown>);
}

export function clearMixedParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMixedParamsRequest);
}
