import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const REF_PART_ROUTE = 'ref-part' as const;

const refPartResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isRefPartRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === REF_PART_ROUTE;
}

export function stubRefPart(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      payload?: Payload;
    },
    typeof REF_PART_ROUTE,
    typeof refPartResponder
  >): StubHandle {
  return stub.stub2<{
    payload?: Payload;
  }>()(
    'POST',
    REF_PART_ROUTE,
    async (request) => {
      throw await response(refPartResponder, request);
    }
  );
}

export function refPartRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof REF_PART_ROUTE, {
      payload?: Payload;
    }>)[] {
  return stub.requests.filter(isRefPartRequest).map((x) => x.request as StubRequestInfo<typeof REF_PART_ROUTE, {
      payload?: Payload;
    }>);
}

export function clearRefPartRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isRefPartRequest);
}
