import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FORM_DATA_PARAMS_ROUTE = 'form' as const;

const formDataParamsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFormDataParamsRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === FORM_DATA_PARAMS_ROUTE;
}

export function stubFormDataParams(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof FORM_DATA_PARAMS_ROUTE,
    typeof formDataParamsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'POST',
    FORM_DATA_PARAMS_ROUTE,
    async (request) => {
      throw await response(formDataParamsResponder, request);
    }
  );
}

export function formDataParamsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FORM_DATA_PARAMS_ROUTE, unknown>)[] {
  return stub.requests.filter(isFormDataParamsRequest).map((x) => x.request as StubRequestInfo<typeof FORM_DATA_PARAMS_ROUTE, unknown>);
}

export function clearFormDataParamsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFormDataParamsRequest);
}
