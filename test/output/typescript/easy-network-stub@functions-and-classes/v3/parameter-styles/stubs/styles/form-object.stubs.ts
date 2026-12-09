import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FORM_OBJECT_ROUTE = 'query-form-object?{coordinates?:{\n  label?: string;\n  count?: number;\n}}' as const;

const formObjectResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFormObjectRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === FORM_OBJECT_ROUTE;
}

export function stubFormObject(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof FORM_OBJECT_ROUTE,
    typeof formObjectResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    FORM_OBJECT_ROUTE,
    async (request) => {
      throw await response(formObjectResponder, request);
    }
  );
}

export function formObjectRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FORM_OBJECT_ROUTE, unknown>)[] {
  return stub.requests.filter(isFormObjectRequest).map((x) => x.request as StubRequestInfo<typeof FORM_OBJECT_ROUTE, unknown>);
}

export function clearFormObjectRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFormObjectRequest);
}
