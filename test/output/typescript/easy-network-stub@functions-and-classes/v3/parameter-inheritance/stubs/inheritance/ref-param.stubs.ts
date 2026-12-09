import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const REF_PARAM_ROUTE = 'ref-param/{id:string}?{page?:number}' as const;

const refParamResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isRefParamRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === REF_PARAM_ROUTE;
}

export function stubRefParam(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof REF_PARAM_ROUTE,
    typeof refParamResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    REF_PARAM_ROUTE,
    async (request) => {
      throw await response(refParamResponder, request);
    }
  );
}

export function refParamRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof REF_PARAM_ROUTE, unknown>)[] {
  return stub.requests.filter(isRefParamRequest).map((x) => x.request as StubRequestInfo<typeof REF_PARAM_ROUTE, unknown>);
}

export function clearRefParamRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRefParamRequest);
}
