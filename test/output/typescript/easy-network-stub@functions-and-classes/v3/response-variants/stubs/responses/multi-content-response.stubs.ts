import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MULTI_CONTENT_RESPONSE_ROUTE = 'multi-content' as const;

const multiContentResponseResponder = getStubResponder<{
    200: Thing;
    401: never;
    403: never;
    500: never;
  }>();

function isMultiContentResponseRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === MULTI_CONTENT_RESPONSE_ROUTE;
}

export function stubMultiContentResponse(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof MULTI_CONTENT_RESPONSE_ROUTE,
    typeof multiContentResponseResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    MULTI_CONTENT_RESPONSE_ROUTE,
    async (request) => {
      throw await response(multiContentResponseResponder, request);
    }
  );
}

export function multiContentResponseRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MULTI_CONTENT_RESPONSE_ROUTE, unknown>)[] {
  return stub.requests.filter(isMultiContentResponseRequest).map((x) => x.request as StubRequestInfo<typeof MULTI_CONTENT_RESPONSE_ROUTE, unknown>);
}

export function clearMultiContentResponseRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMultiContentResponseRequest);
}
