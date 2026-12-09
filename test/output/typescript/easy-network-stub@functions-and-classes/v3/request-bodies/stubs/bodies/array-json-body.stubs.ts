import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ARRAY_JSON_BODY_ROUTE = 'json-array' as const;

const arrayJsonBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isArrayJsonBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === ARRAY_JSON_BODY_ROUTE;
}

export function stubArrayJsonBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    (Payload)[],
    typeof ARRAY_JSON_BODY_ROUTE,
    typeof arrayJsonBodyResponder
  >): StubHandle {
  return stub.stub2<(Payload)[]>()(
    'POST',
    ARRAY_JSON_BODY_ROUTE,
    async (request) => {
      throw await response(arrayJsonBodyResponder, request);
    }
  );
}

export function arrayJsonBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ARRAY_JSON_BODY_ROUTE, (Payload)[]>)[] {
  return stub.requests.filter(isArrayJsonBodyRequest).map((x) => x.request as StubRequestInfo<typeof ARRAY_JSON_BODY_ROUTE, (Payload)[]>);
}

export function clearArrayJsonBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isArrayJsonBodyRequest);
}
