import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ANY_BODY_ROUTE = 'any' as const;

const anyBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isAnyBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === ANY_BODY_ROUTE;
}

export function stubAnyBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ANY_BODY_ROUTE,
    typeof anyBodyResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'POST',
    ANY_BODY_ROUTE,
    async (request) => {
      throw await response(anyBodyResponder, request);
    }
  );
}

export function anyBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ANY_BODY_ROUTE, unknown>)[] {
  return stub.requests.filter(isAnyBodyRequest).map((x) => x.request as StubRequestInfo<typeof ANY_BODY_ROUTE, unknown>);
}

export function clearAnyBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isAnyBodyRequest);
}
