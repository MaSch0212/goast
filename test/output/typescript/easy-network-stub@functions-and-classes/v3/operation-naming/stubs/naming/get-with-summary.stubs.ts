import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_WITH_SUMMARY_ROUTE = 'with-summary' as const;

const getWithSummaryResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isGetWithSummaryRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_WITH_SUMMARY_ROUTE;
}

export function stubGetWithSummary(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_WITH_SUMMARY_ROUTE,
    typeof getWithSummaryResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_WITH_SUMMARY_ROUTE,
    async (request) => {
      throw await response(getWithSummaryResponder, request);
    }
  );
}

export function getWithSummaryRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_WITH_SUMMARY_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetWithSummaryRequest).map((x) => x.request as StubRequestInfo<typeof GET_WITH_SUMMARY_ROUTE, unknown>);
}

export function clearGetWithSummaryRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetWithSummaryRequest);
}
