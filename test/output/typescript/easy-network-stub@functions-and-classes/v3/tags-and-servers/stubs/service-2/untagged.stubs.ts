import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const UNTAGGED_ROUTE = 'untagged' as const;

const untaggedResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isUntaggedRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === UNTAGGED_ROUTE;
}

export function stubUntagged(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof UNTAGGED_ROUTE,
    typeof untaggedResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    UNTAGGED_ROUTE,
    async (request) => {
      throw await response(untaggedResponder, request);
    }
  );
}

export function untaggedRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof UNTAGGED_ROUTE, unknown>)[] {
  return stub.requests.filter(isUntaggedRequest).map((x) => x.request as StubRequestInfo<typeof UNTAGGED_ROUTE, unknown>);
}

export function clearUntaggedRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isUntaggedRequest);
}
