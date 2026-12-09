import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const NO_CONTENT_ROUTE = 'no-content' as const;

const noContentResponder = getStubResponder<{
    204: never;
    401: never;
    403: never;
    500: never;
  }>();

function isNoContentRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === NO_CONTENT_ROUTE;
}

export function stubNoContent(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof NO_CONTENT_ROUTE,
    typeof noContentResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    NO_CONTENT_ROUTE,
    async (request) => {
      throw await response(noContentResponder, request);
    }
  );
}

export function noContentRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof NO_CONTENT_ROUTE, unknown>)[] {
  return stub.requests.filter(isNoContentRequest).map((x) => x.request as StubRequestInfo<typeof NO_CONTENT_ROUTE, unknown>);
}

export function clearNoContentRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isNoContentRequest);
}
