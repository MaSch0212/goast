import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MATRIX_PATH_ROUTE = 'matrix-path/{values:string[]}' as const;

const matrixPathResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isMatrixPathRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === MATRIX_PATH_ROUTE;
}

export function stubMatrixPath(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof MATRIX_PATH_ROUTE,
    typeof matrixPathResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    MATRIX_PATH_ROUTE,
    async (request) => {
      throw await response(matrixPathResponder, request);
    }
  );
}

export function matrixPathRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MATRIX_PATH_ROUTE, unknown>)[] {
  return stub.requests.filter(isMatrixPathRequest).map((x) => x.request as StubRequestInfo<typeof MATRIX_PATH_ROUTE, unknown>);
}

export function clearMatrixPathRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMatrixPathRequest);
}
