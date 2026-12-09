import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ONLY_DEFAULT_ROUTE = 'only-default' as const;

const onlyDefaultResponder = getStubResponder<{
    401: never;
    403: never;
    500: never;
  }>();

function isOnlyDefaultRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === ONLY_DEFAULT_ROUTE;
}

export function stubOnlyDefault(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ONLY_DEFAULT_ROUTE,
    typeof onlyDefaultResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    ONLY_DEFAULT_ROUTE,
    async (request) => {
      throw await response(onlyDefaultResponder, request);
    }
  );
}

export function onlyDefaultRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ONLY_DEFAULT_ROUTE, unknown>)[] {
  return stub.requests.filter(isOnlyDefaultRequest).map((x) => x.request as StubRequestInfo<typeof ONLY_DEFAULT_ROUTE, unknown>);
}

export function clearOnlyDefaultRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOnlyDefaultRequest);
}
