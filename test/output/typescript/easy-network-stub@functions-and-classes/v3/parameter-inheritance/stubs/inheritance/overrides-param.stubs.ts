import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OVERRIDES_PARAM_ROUTE = 'overridden/{id:string}?{common?:number}' as const;

const overridesParamResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOverridesParamRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === OVERRIDES_PARAM_ROUTE;
}

export function stubOverridesParam(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof OVERRIDES_PARAM_ROUTE,
    typeof overridesParamResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    OVERRIDES_PARAM_ROUTE,
    async (request) => {
      throw await response(overridesParamResponder, request);
    }
  );
}

export function overridesParamRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OVERRIDES_PARAM_ROUTE, unknown>)[] {
  return stub.requests.filter(isOverridesParamRequest).map((x) => x.request as StubRequestInfo<typeof OVERRIDES_PARAM_ROUTE, unknown>);
}

export function clearOverridesParamRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOverridesParamRequest);
}
