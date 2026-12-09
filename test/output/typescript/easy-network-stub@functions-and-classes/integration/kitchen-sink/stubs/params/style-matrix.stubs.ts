import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const STYLE_MATRIX_ROUTE = 'styles?{formExploded?:string[]}&{formUnexploded?:string[]}&{spaceDelimited?:string[]}' as const;

const styleMatrixResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isStyleMatrixRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === STYLE_MATRIX_ROUTE;
}

export function stubStyleMatrix(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof STYLE_MATRIX_ROUTE,
    typeof styleMatrixResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    STYLE_MATRIX_ROUTE,
    async (request) => {
      throw await response(styleMatrixResponder, request);
    }
  );
}

export function styleMatrixRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof STYLE_MATRIX_ROUTE, unknown>)[] {
  return stub.requests.filter(isStyleMatrixRequest).map((x) => x.request as StubRequestInfo<typeof STYLE_MATRIX_ROUTE, unknown>);
}

export function clearStyleMatrixRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isStyleMatrixRequest);
}
