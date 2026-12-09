import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PATH_STYLE_SIMPLE_ROUTE = 'styles/{values:string[]}' as const;

const pathStyleSimpleResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPathStyleSimpleRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === PATH_STYLE_SIMPLE_ROUTE;
}

export function stubPathStyleSimple(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PATH_STYLE_SIMPLE_ROUTE,
    typeof pathStyleSimpleResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    PATH_STYLE_SIMPLE_ROUTE,
    async (request) => {
      throw await response(pathStyleSimpleResponder, request);
    }
  );
}

export function pathStyleSimpleRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PATH_STYLE_SIMPLE_ROUTE, unknown>)[] {
  return stub.requests.filter(isPathStyleSimpleRequest).map((x) => x.request as StubRequestInfo<typeof PATH_STYLE_SIMPLE_ROUTE, unknown>);
}

export function clearPathStyleSimpleRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPathStyleSimpleRequest);
}
