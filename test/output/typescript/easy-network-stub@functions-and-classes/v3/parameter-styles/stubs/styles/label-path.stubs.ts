import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const LABEL_PATH_ROUTE = 'label-path/{values:string[]}' as const;

const labelPathResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isLabelPathRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === LABEL_PATH_ROUTE;
}

export function stubLabelPath(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof LABEL_PATH_ROUTE,
    typeof labelPathResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    LABEL_PATH_ROUTE,
    async (request) => {
      throw await response(labelPathResponder, request);
    }
  );
}

export function labelPathRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof LABEL_PATH_ROUTE, unknown>)[] {
  return stub.requests.filter(isLabelPathRequest).map((x) => x.request as StubRequestInfo<typeof LABEL_PATH_ROUTE, unknown>);
}

export function clearLabelPathRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isLabelPathRequest);
}
