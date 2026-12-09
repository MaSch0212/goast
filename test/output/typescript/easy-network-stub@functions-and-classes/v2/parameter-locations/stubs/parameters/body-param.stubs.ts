import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const BODY_PARAM_ROUTE = 'body' as const;

const bodyParamResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isBodyParamRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === BODY_PARAM_ROUTE;
}

export function stubBodyParam(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof BODY_PARAM_ROUTE,
    typeof bodyParamResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'POST',
    BODY_PARAM_ROUTE,
    async (request) => {
      throw await response(bodyParamResponder, request);
    }
  );
}

export function bodyParamRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof BODY_PARAM_ROUTE, unknown>)[] {
  return stub.requests.filter(isBodyParamRequest).map((x) => x.request as StubRequestInfo<typeof BODY_PARAM_ROUTE, unknown>);
}

export function clearBodyParamRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isBodyParamRequest);
}
