import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const RESERVED_CHAR_PARAM_ROUTE = 'reserved?{filter?:string}' as const;

const reservedCharParamResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isReservedCharParamRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === RESERVED_CHAR_PARAM_ROUTE;
}

export function stubReservedCharParam(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof RESERVED_CHAR_PARAM_ROUTE,
    typeof reservedCharParamResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    RESERVED_CHAR_PARAM_ROUTE,
    async (request) => {
      throw await response(reservedCharParamResponder, request);
    }
  );
}

export function reservedCharParamRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof RESERVED_CHAR_PARAM_ROUTE, unknown>)[] {
  return stub.requests.filter(isReservedCharParamRequest).map((x) => x.request as StubRequestInfo<typeof RESERVED_CHAR_PARAM_ROUTE, unknown>);
}

export function clearReservedCharParamRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isReservedCharParamRequest);
}
