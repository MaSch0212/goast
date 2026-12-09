import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ALL_LOCATIONS_ROUTE = 'locations/{pathParam:string}?{queryParam?:string}' as const;

const allLocationsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isAllLocationsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === ALL_LOCATIONS_ROUTE;
}

export function stubAllLocations(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof ALL_LOCATIONS_ROUTE,
    typeof allLocationsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    ALL_LOCATIONS_ROUTE,
    async (request) => {
      throw await response(allLocationsResponder, request);
    }
  );
}

export function allLocationsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ALL_LOCATIONS_ROUTE, unknown>)[] {
  return stub.requests.filter(isAllLocationsRequest).map((x) => x.request as StubRequestInfo<typeof ALL_LOCATIONS_ROUTE, unknown>);
}

export function clearAllLocationsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isAllLocationsRequest);
}
