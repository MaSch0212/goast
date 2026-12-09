import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Error } from '../../models/error';
import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ERROR_CODES_ROUTE = 'errors' as const;

const errorCodesResponder = getStubResponder<{
    200: Thing;
    400: Error;
    401: Error;
    403: never;
    404: Error;
    500: Error;
  }>();

function isErrorCodesRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === ERROR_CODES_ROUTE;
}

export function stubErrorCodes(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ERROR_CODES_ROUTE,
    typeof errorCodesResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    ERROR_CODES_ROUTE,
    async (request) => {
      throw await response(errorCodesResponder, request);
    }
  );
}

export function errorCodesRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ERROR_CODES_ROUTE, unknown>)[] {
  return stub.requests.filter(isErrorCodesRequest).map((x) => x.request as StubRequestInfo<typeof ERROR_CODES_ROUTE, unknown>);
}

export function clearErrorCodesRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isErrorCodesRequest);
}
