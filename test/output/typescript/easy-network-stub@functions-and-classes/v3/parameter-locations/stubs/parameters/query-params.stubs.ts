import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const QUERY_PARAMS_ROUTE = 'query?{requiredString:string}&{optionalString?:string}&{intWithDefault?:number}&{flag?:boolean}' as const;

const queryParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isQueryParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === QUERY_PARAMS_ROUTE;
}

export function stubQueryParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof QUERY_PARAMS_ROUTE,
    typeof queryParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    QUERY_PARAMS_ROUTE,
    async (request) => {
      throw await response(queryParamsResponder, request);
    }
  );
}

export function queryParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof QUERY_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isQueryParamsRequest).map((x) => x.request as StubRequestInfo<typeof QUERY_PARAMS_ROUTE, unknown>);
}

export function clearQueryParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isQueryParamsRequest);
}
