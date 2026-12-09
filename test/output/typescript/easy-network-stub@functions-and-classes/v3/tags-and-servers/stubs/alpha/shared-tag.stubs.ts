import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SHARED_TAG_ROUTE = 'shared-tag' as const;

const sharedTagResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isSharedTagRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SHARED_TAG_ROUTE;
}

export function stubSharedTag(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SHARED_TAG_ROUTE,
    typeof sharedTagResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SHARED_TAG_ROUTE,
    async (request) => {
      throw await response(sharedTagResponder, request);
    }
  );
}

export function sharedTagRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SHARED_TAG_ROUTE, unknown>)[] {
  return stub.requests.filter(isSharedTagRequest).map((x) => x.request as StubRequestInfo<typeof SHARED_TAG_ROUTE, unknown>);
}

export function clearSharedTagRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSharedTagRequest);
}
