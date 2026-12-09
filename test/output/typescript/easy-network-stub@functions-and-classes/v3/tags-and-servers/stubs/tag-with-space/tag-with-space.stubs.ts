import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const TAG_WITH_SPACE_ROUTE = 'tag-with-space' as const;

const tagWithSpaceResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isTagWithSpaceRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === TAG_WITH_SPACE_ROUTE;
}

export function stubTagWithSpace(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof TAG_WITH_SPACE_ROUTE,
    typeof tagWithSpaceResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    TAG_WITH_SPACE_ROUTE,
    async (request) => {
      throw await response(tagWithSpaceResponder, request);
    }
  );
}

export function tagWithSpaceRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof TAG_WITH_SPACE_ROUTE, unknown>)[] {
  return stub.requests.filter(isTagWithSpaceRequest).map((x) => x.request as StubRequestInfo<typeof TAG_WITH_SPACE_ROUTE, unknown>);
}

export function clearTagWithSpaceRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isTagWithSpaceRequest);
}
