import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const JSON_BODY_ROUTE = 'json' as const;

const jsonBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isJsonBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === JSON_BODY_ROUTE;
}

export function stubJsonBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Payload,
    typeof JSON_BODY_ROUTE,
    typeof jsonBodyResponder
  >): StubHandle {
  return stub.stub2<Payload>()(
    'POST',
    JSON_BODY_ROUTE,
    async (request) => {
      throw await response(jsonBodyResponder, request);
    }
  );
}

export function jsonBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof JSON_BODY_ROUTE, Payload>)[] {
  return stub.requests.filter(isJsonBodyRequest).map((x) => x.request as StubRequestInfo<typeof JSON_BODY_ROUTE, Payload>);
}

export function clearJsonBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isJsonBodyRequest);
}
