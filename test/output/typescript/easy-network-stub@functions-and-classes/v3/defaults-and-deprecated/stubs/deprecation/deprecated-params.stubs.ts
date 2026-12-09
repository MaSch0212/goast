import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DEPRECATED_PARAMS_ROUTE = 'deprecated-params?{withDesc?:string}&{noDesc?:string}&{plain?:string}' as const;

const deprecatedParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeprecatedParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === DEPRECATED_PARAMS_ROUTE;
}

export function stubDeprecatedParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DEPRECATED_PARAMS_ROUTE,
    typeof deprecatedParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    DEPRECATED_PARAMS_ROUTE,
    async (request) => {
      throw await response(deprecatedParamsResponder, request);
    }
  );
}

export function deprecatedParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DEPRECATED_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeprecatedParamsRequest).map((x) => x.request as StubRequestInfo<typeof DEPRECATED_PARAMS_ROUTE, unknown>);
}

export function clearDeprecatedParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeprecatedParamsRequest);
}
