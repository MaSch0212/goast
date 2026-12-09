import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DESCRIBED_BODY_ROUTE = 'described-body' as const;

const describedBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDescribedBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === DESCRIBED_BODY_ROUTE;
}

export function stubDescribedBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Payload,
    typeof DESCRIBED_BODY_ROUTE,
    typeof describedBodyResponder
  >): StubHandle {
  return stub.stub2<Payload>()(
    'POST',
    DESCRIBED_BODY_ROUTE,
    async (request) => {
      throw await response(describedBodyResponder, request);
    }
  );
}

export function describedBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DESCRIBED_BODY_ROUTE, Payload>)[] {
  return stub.requests.filter(isDescribedBodyRequest).map((x) => x.request as StubRequestInfo<typeof DESCRIBED_BODY_ROUTE, Payload>);
}

export function clearDescribedBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDescribedBodyRequest);
}
