import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SUCCESS_AND_DEFAULT_ROUTE = 'default' as const;

const successAndDefaultResponder = getStubResponder<{
    200: Thing;
    401: never;
    403: never;
    500: never;
  }>();

function isSuccessAndDefaultRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SUCCESS_AND_DEFAULT_ROUTE;
}

export function stubSuccessAndDefault(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SUCCESS_AND_DEFAULT_ROUTE,
    typeof successAndDefaultResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SUCCESS_AND_DEFAULT_ROUTE,
    async (request) => {
      throw await response(successAndDefaultResponder, request);
    }
  );
}

export function successAndDefaultRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SUCCESS_AND_DEFAULT_ROUTE, unknown>)[] {
  return stub.requests.filter(isSuccessAndDefaultRequest).map((x) => x.request as StubRequestInfo<typeof SUCCESS_AND_DEFAULT_ROUTE, unknown>);
}

export function clearSuccessAndDefaultRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSuccessAndDefaultRequest);
}
