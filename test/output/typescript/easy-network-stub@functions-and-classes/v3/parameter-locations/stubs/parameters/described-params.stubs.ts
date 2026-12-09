import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DESCRIBED_PARAMS_ROUTE = 'described?{withDescription?:string}&{withoutDescription?:string}&{withExample?:string}&{withRefSchema?:ParamSchema}' as const;

const describedParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDescribedParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === DESCRIBED_PARAMS_ROUTE;
}

export function stubDescribedParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DESCRIBED_PARAMS_ROUTE,
    typeof describedParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    DESCRIBED_PARAMS_ROUTE,
    async (request) => {
      throw await response(describedParamsResponder, request);
    }
  );
}

export function describedParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DESCRIBED_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isDescribedParamsRequest).map((x) => x.request as StubRequestInfo<typeof DESCRIBED_PARAMS_ROUTE, unknown>);
}

export function clearDescribedParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDescribedParamsRequest);
}
