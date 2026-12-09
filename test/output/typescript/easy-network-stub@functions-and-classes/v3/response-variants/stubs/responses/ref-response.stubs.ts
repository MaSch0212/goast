import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const REF_RESPONSE_ROUTE = 'ref-response' as const;

const refResponseResponder = getStubResponder<{
    200: Thing;
    401: never;
    403: never;
    500: never;
  }>();

function isRefResponseRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === REF_RESPONSE_ROUTE;
}

export function stubRefResponse(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof REF_RESPONSE_ROUTE,
    typeof refResponseResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    REF_RESPONSE_ROUTE,
    async (request) => {
      throw await response(refResponseResponder, request);
    }
  );
}

export function refResponseRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof REF_RESPONSE_ROUTE, unknown>)[] {
  return stub.requests.filter(isRefResponseRequest).map((x) => x.request as StubRequestInfo<typeof REF_RESPONSE_ROUTE, unknown>);
}

export function clearRefResponseRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRefResponseRequest);
}
