import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const REF_BODY_ROUTE = 'ref-body' as const;

const refBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isRefBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === REF_BODY_ROUTE;
}

export function stubRefBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Payload,
    typeof REF_BODY_ROUTE,
    typeof refBodyResponder
  >): StubHandle {
  return stub.stub2<Payload>()(
    'POST',
    REF_BODY_ROUTE,
    async (request) => {
      throw await response(refBodyResponder, request);
    }
  );
}

export function refBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof REF_BODY_ROUTE, Payload>)[] {
  return stub.requests.filter(isRefBodyRequest).map((x) => x.request as StubRequestInfo<typeof REF_BODY_ROUTE, Payload>);
}

export function clearRefBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRefBodyRequest);
}
