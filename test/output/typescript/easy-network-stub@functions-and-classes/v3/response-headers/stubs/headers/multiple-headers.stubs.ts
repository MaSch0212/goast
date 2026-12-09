import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MULTIPLE_HEADERS_ROUTE = 'many' as const;

const multipleHeadersResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isMultipleHeadersRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === MULTIPLE_HEADERS_ROUTE;
}

export function stubMultipleHeaders(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof MULTIPLE_HEADERS_ROUTE,
    typeof multipleHeadersResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    MULTIPLE_HEADERS_ROUTE,
    async (request) => {
      throw await response(multipleHeadersResponder, request);
    }
  );
}

export function multipleHeadersRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MULTIPLE_HEADERS_ROUTE, unknown>)[] {
  return stub.requests.filter(isMultipleHeadersRequest).map((x) => x.request as StubRequestInfo<typeof MULTIPLE_HEADERS_ROUTE, unknown>);
}

export function clearMultipleHeadersRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMultipleHeadersRequest);
}
