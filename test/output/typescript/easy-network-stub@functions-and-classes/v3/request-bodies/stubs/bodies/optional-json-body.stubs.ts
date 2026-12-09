import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Payload } from '../../models/payload';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OPTIONAL_JSON_BODY_ROUTE = 'json-optional' as const;

const optionalJsonBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOptionalJsonBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === OPTIONAL_JSON_BODY_ROUTE;
}

export function stubOptionalJsonBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Payload,
    typeof OPTIONAL_JSON_BODY_ROUTE,
    typeof optionalJsonBodyResponder
  >): StubHandle {
  return stub.stub2<Payload>()(
    'POST',
    OPTIONAL_JSON_BODY_ROUTE,
    async (request) => {
      throw await response(optionalJsonBodyResponder, request);
    }
  );
}

export function optionalJsonBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OPTIONAL_JSON_BODY_ROUTE, Payload>)[] {
  return stub.requests.filter(isOptionalJsonBodyRequest).map((x) => x.request as StubRequestInfo<typeof OPTIONAL_JSON_BODY_ROUTE, Payload>);
}

export function clearOptionalJsonBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOptionalJsonBodyRequest);
}
