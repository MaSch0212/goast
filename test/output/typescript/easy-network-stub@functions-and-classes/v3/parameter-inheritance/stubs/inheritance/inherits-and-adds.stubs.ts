import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const INHERITS_AND_ADDS_ROUTE = 'inherited/{id:string}?{common?:string}&{extra?:string}' as const;

const inheritsAndAddsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isInheritsAndAddsRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === INHERITS_AND_ADDS_ROUTE;
}

export function stubInheritsAndAdds(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof INHERITS_AND_ADDS_ROUTE,
    typeof inheritsAndAddsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'POST',
    INHERITS_AND_ADDS_ROUTE,
    async (request) => {
      throw await response(inheritsAndAddsResponder, request);
    }
  );
}

export function inheritsAndAddsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof INHERITS_AND_ADDS_ROUTE, unknown>)[] {
  return stub.requests.filter(isInheritsAndAddsRequest).map((x) => x.request as StubRequestInfo<typeof INHERITS_AND_ADDS_ROUTE, unknown>);
}

export function clearInheritsAndAddsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isInheritsAndAddsRequest);
}
