import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const TEXT_BODY_ROUTE = 'text' as const;

const textBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isTextBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === TEXT_BODY_ROUTE;
}

export function stubTextBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    string,
    typeof TEXT_BODY_ROUTE,
    typeof textBodyResponder
  >): StubHandle {
  return stub.stub2<string>()(
    'POST',
    TEXT_BODY_ROUTE,
    async (request) => {
      throw await response(textBodyResponder, request);
    }
  );
}

export function textBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof TEXT_BODY_ROUTE, string>)[] {
  return stub.requests.filter(isTextBodyRequest).map((x) => x.request as StubRequestInfo<typeof TEXT_BODY_ROUTE, string>);
}

export function clearTextBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isTextBodyRequest);
}
