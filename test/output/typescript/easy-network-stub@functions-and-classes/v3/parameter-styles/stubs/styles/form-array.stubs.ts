import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FORM_ARRAY_ROUTE = 'query-form-array?{tags?:string[]}' as const;

const formArrayResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFormArrayRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === FORM_ARRAY_ROUTE;
}

export function stubFormArray(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof FORM_ARRAY_ROUTE,
    typeof formArrayResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    FORM_ARRAY_ROUTE,
    async (request) => {
      throw await response(formArrayResponder, request);
    }
  );
}

export function formArrayRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FORM_ARRAY_ROUTE, unknown>)[] {
  return stub.requests.filter(isFormArrayRequest).map((x) => x.request as StubRequestInfo<typeof FORM_ARRAY_ROUTE, unknown>);
}

export function clearFormArrayRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFormArrayRequest);
}
