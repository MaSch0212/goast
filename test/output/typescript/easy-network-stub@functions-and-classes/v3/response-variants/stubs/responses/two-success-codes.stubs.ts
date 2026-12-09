import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { OtherThing } from '../../models/other-thing';
import type { Thing } from '../../models/thing';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const TWO_SUCCESS_CODES_ROUTE = 'two-success' as const;

const twoSuccessCodesResponder = getStubResponder<{
    200: Thing;
    201: OtherThing;
    401: never;
    403: never;
    500: never;
  }>();

function isTwoSuccessCodesRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === TWO_SUCCESS_CODES_ROUTE;
}

export function stubTwoSuccessCodes(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof TWO_SUCCESS_CODES_ROUTE,
    typeof twoSuccessCodesResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    TWO_SUCCESS_CODES_ROUTE,
    async (request) => {
      throw await response(twoSuccessCodesResponder, request);
    }
  );
}

export function twoSuccessCodesRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof TWO_SUCCESS_CODES_ROUTE, unknown>)[] {
  return stub.requests.filter(isTwoSuccessCodesRequest).map((x) => x.request as StubRequestInfo<typeof TWO_SUCCESS_CODES_ROUTE, unknown>);
}

export function clearTwoSuccessCodesRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isTwoSuccessCodesRequest);
}
