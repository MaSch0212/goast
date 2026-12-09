import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const TWO_PATH_PARAMS_ROUTE = 'path/{id:string}/{sub:number}' as const;

const twoPathParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isTwoPathParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === TWO_PATH_PARAMS_ROUTE;
}

export function stubTwoPathParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof TWO_PATH_PARAMS_ROUTE,
    typeof twoPathParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    TWO_PATH_PARAMS_ROUTE,
    async (request) => {
      throw await response(twoPathParamsResponder, request);
    }
  );
}

export function twoPathParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof TWO_PATH_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isTwoPathParamsRequest).map((x) => x.request as StubRequestInfo<typeof TWO_PATH_PARAMS_ROUTE, unknown>);
}

export function clearTwoPathParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isTwoPathParamsRequest);
}
