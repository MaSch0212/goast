import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const PIPE_DELIMITED_ROUTE = 'query-pipe-delimited?{tags?:string[]}' as const;

const pipeDelimitedResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isPipeDelimitedRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === PIPE_DELIMITED_ROUTE;
}

export function stubPipeDelimited(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof PIPE_DELIMITED_ROUTE,
    typeof pipeDelimitedResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    PIPE_DELIMITED_ROUTE,
    async (request) => {
      throw await response(pipeDelimitedResponder, request);
    }
  );
}

export function pipeDelimitedRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof PIPE_DELIMITED_ROUTE, unknown>)[] {
  return stub.requests.filter(isPipeDelimitedRequest).map((x) => x.request as StubRequestInfo<typeof PIPE_DELIMITED_ROUTE, unknown>);
}

export function clearPipeDelimitedRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isPipeDelimitedRequest);
}
