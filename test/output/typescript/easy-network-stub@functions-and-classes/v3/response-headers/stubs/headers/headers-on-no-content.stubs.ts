import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const HEADERS_ON_NO_CONTENT_ROUTE = 'no-content-headers' as const;

const headersOnNoContentResponder = getStubResponder<{
    204: never;
    401: never;
    403: never;
    500: never;
  }>();

function isHeadersOnNoContentRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === HEADERS_ON_NO_CONTENT_ROUTE;
}

export function stubHeadersOnNoContent(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof HEADERS_ON_NO_CONTENT_ROUTE,
    typeof headersOnNoContentResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    HEADERS_ON_NO_CONTENT_ROUTE,
    async (request) => {
      throw await response(headersOnNoContentResponder, request);
    }
  );
}

export function headersOnNoContentRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof HEADERS_ON_NO_CONTENT_ROUTE, unknown>)[] {
  return stub.requests.filter(isHeadersOnNoContentRequest).map((x) => x.request as StubRequestInfo<typeof HEADERS_ON_NO_CONTENT_ROUTE, unknown>);
}

export function clearHeadersOnNoContentRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isHeadersOnNoContentRequest);
}
