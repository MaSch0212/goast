import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_ROUTE = '' as const;

const getResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_ROUTE;
}

export function stubGet(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_ROUTE,
    typeof getResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_ROUTE,
    async (request) => {
      throw await response(getResponder, request);
    }
  );
}

export function getRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetRequest).map((x) => x.request as StubRequestInfo<typeof GET_ROUTE, unknown>);
}

export function clearGetRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetRequest);
}
