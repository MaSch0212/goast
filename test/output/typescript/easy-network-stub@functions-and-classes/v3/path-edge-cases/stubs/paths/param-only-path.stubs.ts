import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PARAM_ONLY_PATH_ROUTE = '{id:string}' as const;

const paramOnlyPathResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isParamOnlyPathRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === PARAM_ONLY_PATH_ROUTE;
}

export function stubParamOnlyPath(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PARAM_ONLY_PATH_ROUTE,
    typeof paramOnlyPathResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    PARAM_ONLY_PATH_ROUTE,
    async (request) => {
      throw await response(paramOnlyPathResponder, request);
    }
  );
}

export function paramOnlyPathRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PARAM_ONLY_PATH_ROUTE, unknown>)[] {
  return stub.requests.filter(isParamOnlyPathRequest).map((x) => x.request as StubRequestInfo<typeof PARAM_ONLY_PATH_ROUTE, unknown>);
}

export function clearParamOnlyPathRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isParamOnlyPathRequest);
}
