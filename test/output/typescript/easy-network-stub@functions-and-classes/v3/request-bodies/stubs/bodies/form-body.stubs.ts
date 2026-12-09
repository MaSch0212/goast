import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FORM_BODY_ROUTE = 'form' as const;

const formBodyResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFormBodyRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === FORM_BODY_ROUTE;
}

export function stubFormBody(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      username?: string;
      age?: number;
      subscribed?: boolean;
    },
    typeof FORM_BODY_ROUTE,
    typeof formBodyResponder
  >): StubHandle {
  return stub.stub2<{
    username?: string;
    age?: number;
    subscribed?: boolean;
  }>()(
    'POST',
    FORM_BODY_ROUTE,
    async (request) => {
      throw await response(formBodyResponder, request);
    }
  );
}

export function formBodyRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FORM_BODY_ROUTE, {
      username?: string;
      age?: number;
      subscribed?: boolean;
    }>)[] {
  return stub.requests.filter(isFormBodyRequest).map((x) => x.request as StubRequestInfo<typeof FORM_BODY_ROUTE, {
      username?: string;
      age?: number;
      subscribed?: boolean;
    }>);
}

export function clearFormBodyRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFormBodyRequest);
}
