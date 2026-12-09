import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Error } from '../../models/error';
import type { Widget } from '../../models/widget';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_WIDGET_ROUTE = 'widgets/{id:string}' as const;

const getWidgetResponder = getStubResponder<{
    200: Widget;
    400: Error;
    401: never;
    403: never;
    404: Error;
    500: Error;
  }>();

function isGetWidgetRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_WIDGET_ROUTE;
}

export function stubGetWidget(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_WIDGET_ROUTE,
    typeof getWidgetResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_WIDGET_ROUTE,
    async (request) => {
      throw await response(getWidgetResponder, request);
    }
  );
}

export function getWidgetRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_WIDGET_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetWidgetRequest).map((x) => x.request as StubRequestInfo<typeof GET_WIDGET_ROUTE, unknown>);
}

export function clearGetWidgetRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetWidgetRequest);
}
