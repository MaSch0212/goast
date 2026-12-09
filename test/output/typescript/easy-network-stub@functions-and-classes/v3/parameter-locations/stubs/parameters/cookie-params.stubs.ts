import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const COOKIE_PARAMS_ROUTE = 'cookie' as const;

const cookieParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isCookieParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === COOKIE_PARAMS_ROUTE;
}

export function stubCookieParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof COOKIE_PARAMS_ROUTE,
    typeof cookieParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    COOKIE_PARAMS_ROUTE,
    async (request) => {
      throw await response(cookieParamsResponder, request);
    }
  );
}

export function cookieParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof COOKIE_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isCookieParamsRequest).map((x) => x.request as StubRequestInfo<typeof COOKIE_PARAMS_ROUTE, unknown>);
}

export function clearCookieParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isCookieParamsRequest);
}
