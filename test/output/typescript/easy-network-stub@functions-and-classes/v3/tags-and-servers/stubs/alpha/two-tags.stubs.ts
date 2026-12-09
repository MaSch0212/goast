import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const TWO_TAGS_ROUTE = 'two-tags' as const;

const twoTagsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isTwoTagsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === TWO_TAGS_ROUTE;
}

export function stubTwoTags(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof TWO_TAGS_ROUTE,
    typeof twoTagsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    TWO_TAGS_ROUTE,
    async (request) => {
      throw await response(twoTagsResponder, request);
    }
  );
}

export function twoTagsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof TWO_TAGS_ROUTE, unknown>)[] {
  return stub.requests.filter(isTwoTagsRequest).map((x) => x.request as StubRequestInfo<typeof TWO_TAGS_ROUTE, unknown>);
}

export function clearTwoTagsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isTwoTagsRequest);
}
