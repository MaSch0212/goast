import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const HEADER_PARAMS_ROUTE = 'header' as const;

const headerParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isHeaderParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === HEADER_PARAMS_ROUTE;
}

export function stubHeaderParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof HEADER_PARAMS_ROUTE,
    typeof headerParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    HEADER_PARAMS_ROUTE,
    async (request) => {
      throw await response(headerParamsResponder, request);
    }
  );
}

export function headerParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof HEADER_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isHeaderParamsRequest).map((x) => x.request as StubRequestInfo<typeof HEADER_PARAMS_ROUTE, unknown>);
}

export function clearHeaderParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isHeaderParamsRequest);
}
