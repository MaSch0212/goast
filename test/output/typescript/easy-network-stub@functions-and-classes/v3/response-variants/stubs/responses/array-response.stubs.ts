import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ARRAY_RESPONSE_ROUTE = 'array' as const;

const arrayResponseResponder = getStubResponder<{
    200: (Thing)[];
    401: never;
    403: never;
    500: never;
  }>();

function isArrayResponseRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === ARRAY_RESPONSE_ROUTE;
}

export function stubArrayResponse(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ARRAY_RESPONSE_ROUTE,
    typeof arrayResponseResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    ARRAY_RESPONSE_ROUTE,
    async (request) => {
      throw await response(arrayResponseResponder, request);
    }
  );
}

export function arrayResponseRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ARRAY_RESPONSE_ROUTE, unknown>)[] {
  return stub.requests.filter(isArrayResponseRequest).map((x) => x.request as StubRequestInfo<typeof ARRAY_RESPONSE_ROUTE, unknown>);
}

export function clearArrayResponseRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isArrayResponseRequest);
}
