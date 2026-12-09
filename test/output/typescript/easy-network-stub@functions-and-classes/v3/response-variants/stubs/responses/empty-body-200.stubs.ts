import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const EMPTY_BODY_200_ROUTE = 'empty-200' as const;

const emptyBody200Responder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isEmptyBody200Request(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === EMPTY_BODY_200_ROUTE;
}

export function stubEmptyBody200(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof EMPTY_BODY_200_ROUTE,
    typeof emptyBody200Responder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    EMPTY_BODY_200_ROUTE,
    async (request) => {
      throw await response(emptyBody200Responder, request);
    }
  );
}

export function emptyBody200Requests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof EMPTY_BODY_200_ROUTE, unknown>)[] {
  return stub.requests.filter(isEmptyBody200Request).map((x) => x.request as StubRequestInfo<typeof EMPTY_BODY_200_ROUTE, unknown>);
}

export function clearEmptyBody200Requests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isEmptyBody200Request);
}
