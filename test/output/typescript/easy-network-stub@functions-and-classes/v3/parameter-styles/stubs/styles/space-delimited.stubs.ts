import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SPACE_DELIMITED_ROUTE = 'query-space-delimited?{tags?:string[]}' as const;

const spaceDelimitedResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isSpaceDelimitedRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SPACE_DELIMITED_ROUTE;
}

export function stubSpaceDelimited(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SPACE_DELIMITED_ROUTE,
    typeof spaceDelimitedResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SPACE_DELIMITED_ROUTE,
    async (request) => {
      throw await response(spaceDelimitedResponder, request);
    }
  );
}

export function spaceDelimitedRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SPACE_DELIMITED_ROUTE, unknown>)[] {
  return stub.requests.filter(isSpaceDelimitedRequest).map((x) => x.request as StubRequestInfo<typeof SPACE_DELIMITED_ROUTE, unknown>);
}

export function clearSpaceDelimitedRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSpaceDelimitedRequest);
}
