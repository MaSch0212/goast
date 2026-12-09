import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ALLOW_EMPTY_VALUE_PARAM_ROUTE = 'empty-value?{search?:string}' as const;

const allowEmptyValueParamResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isAllowEmptyValueParamRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === ALLOW_EMPTY_VALUE_PARAM_ROUTE;
}

export function stubAllowEmptyValueParam(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ALLOW_EMPTY_VALUE_PARAM_ROUTE,
    typeof allowEmptyValueParamResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    ALLOW_EMPTY_VALUE_PARAM_ROUTE,
    async (request) => {
      throw await response(allowEmptyValueParamResponder, request);
    }
  );
}

export function allowEmptyValueParamRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ALLOW_EMPTY_VALUE_PARAM_ROUTE, unknown>)[] {
  return stub.requests.filter(isAllowEmptyValueParamRequest).map((x) => x.request as StubRequestInfo<typeof ALLOW_EMPTY_VALUE_PARAM_ROUTE, unknown>);
}

export function clearAllowEmptyValueParamRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isAllowEmptyValueParamRequest);
}
