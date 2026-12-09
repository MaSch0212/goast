import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MULTI_CONTENT_BODY_ROUTE = 'multi-content' as const;

const multiContentBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isMultiContentBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === MULTI_CONTENT_BODY_ROUTE;
}

export function stubMultiContentBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Payload,
    typeof MULTI_CONTENT_BODY_ROUTE,
    typeof multiContentBodyResponder
  >): StubHandle {
  return stub.stub2<Payload>()(
    'POST',
    MULTI_CONTENT_BODY_ROUTE,
    async (request) => {
      throw await response(multiContentBodyResponder, request);
    }
  );
}

export function multiContentBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MULTI_CONTENT_BODY_ROUTE, Payload>)[] {
  return stub.requests.filter(isMultiContentBodyRequest).map((x) => x.request as StubRequestInfo<typeof MULTI_CONTENT_BODY_ROUTE, Payload>);
}

export function clearMultiContentBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMultiContentBodyRequest);
}
