import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const INLINE_JSON_BODY_ROUTE = 'json-inline' as const;

const inlineJsonBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isInlineJsonBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === INLINE_JSON_BODY_ROUTE;
}

export function stubInlineJsonBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      name: string;
      count?: number;
    },
    typeof INLINE_JSON_BODY_ROUTE,
    typeof inlineJsonBodyResponder
  >): StubHandle {
  return stub.stub2<{
    name: string;
    count?: number;
  }>()(
    'POST',
    INLINE_JSON_BODY_ROUTE,
    async (request) => {
      throw await response(inlineJsonBodyResponder, request);
    }
  );
}

export function inlineJsonBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof INLINE_JSON_BODY_ROUTE, {
      name: string;
      count?: number;
    }>)[] {
  return stub.requests.filter(isInlineJsonBodyRequest).map((x) => x.request as StubRequestInfo<typeof INLINE_JSON_BODY_ROUTE, {
      name: string;
      count?: number;
    }>);
}

export function clearInlineJsonBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isInlineJsonBodyRequest);
}
