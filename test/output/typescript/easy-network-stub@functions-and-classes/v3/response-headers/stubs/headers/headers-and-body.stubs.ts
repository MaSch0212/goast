import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const HEADERS_AND_BODY_ROUTE = 'both' as const;

const headersAndBodyResponder = getStubResponder<{
    200: Thing;
    401: never;
    403: never;
    500: never;
  }>();

function isHeadersAndBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === HEADERS_AND_BODY_ROUTE;
}

export function stubHeadersAndBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof HEADERS_AND_BODY_ROUTE,
    typeof headersAndBodyResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    HEADERS_AND_BODY_ROUTE,
    async (request) => {
      throw await response(headersAndBodyResponder, request);
    }
  );
}

export function headersAndBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof HEADERS_AND_BODY_ROUTE, unknown>)[] {
  return stub.requests.filter(isHeadersAndBodyRequest).map((x) => x.request as StubRequestInfo<typeof HEADERS_AND_BODY_ROUTE, unknown>);
}

export function clearHeadersAndBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isHeadersAndBodyRequest);
}
