import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FORM_ARRAY_NO_EXPLODE_ROUTE = 'query-form-array-no-explode?{tags?:string[]}' as const;

const formArrayNoExplodeResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFormArrayNoExplodeRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === FORM_ARRAY_NO_EXPLODE_ROUTE;
}

export function stubFormArrayNoExplode(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof FORM_ARRAY_NO_EXPLODE_ROUTE,
    typeof formArrayNoExplodeResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    FORM_ARRAY_NO_EXPLODE_ROUTE,
    async (request) => {
      throw await response(formArrayNoExplodeResponder, request);
    }
  );
}

export function formArrayNoExplodeRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FORM_ARRAY_NO_EXPLODE_ROUTE, unknown>)[] {
  return stub.requests.filter(isFormArrayNoExplodeRequest).map((x) => x.request as StubRequestInfo<typeof FORM_ARRAY_NO_EXPLODE_ROUTE, unknown>);
}

export function clearFormArrayNoExplodeRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFormArrayNoExplodeRequest);
}
