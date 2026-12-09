import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_ENCODED_ROUTE = 'encoded/{value:string}?{raw?:string}' as const;

const getEncodedResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetEncodedRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_ENCODED_ROUTE;
}

export function stubGetEncoded(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_ENCODED_ROUTE,
    typeof getEncodedResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_ENCODED_ROUTE,
    async (request) => {
      throw await response(getEncodedResponder, request);
    }
  );
}

export function getEncodedRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_ENCODED_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetEncodedRequest).map((x) => x.request as StubRequestInfo<typeof GET_ENCODED_ROUTE, unknown>);
}

export function clearGetEncodedRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetEncodedRequest);
}
