import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const INHERITS_PARAMS_ROUTE = 'inherited/{id:string}?{common?:string}' as const;

const inheritsParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isInheritsParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === INHERITS_PARAMS_ROUTE;
}

export function stubInheritsParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof INHERITS_PARAMS_ROUTE,
    typeof inheritsParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    INHERITS_PARAMS_ROUTE,
    async (request) => {
      throw await response(inheritsParamsResponder, request);
    }
  );
}

export function inheritsParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof INHERITS_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isInheritsParamsRequest).map((x) => x.request as StubRequestInfo<typeof INHERITS_PARAMS_ROUTE, unknown>);
}

export function clearInheritsParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isInheritsParamsRequest);
}
