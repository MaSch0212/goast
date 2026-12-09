import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Owner } from '../../models/owner';
import type { Pet } from '../../models/pet';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SEARCH_PETS_ROUTE = 'pets/search' as const;

const searchPetsResponder = getStubResponder<{
    200: Pet;
    202: Owner;
    401: never;
    403: never;
    500: never;
  }>();

function isSearchPetsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === SEARCH_PETS_ROUTE;
}

export function stubSearchPets(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof SEARCH_PETS_ROUTE,
    typeof searchPetsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    SEARCH_PETS_ROUTE,
    async (request) => {
      throw await response(searchPetsResponder, request);
    }
  );
}

export function searchPetsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SEARCH_PETS_ROUTE, unknown>)[] {
  return stub.requests.filter(isSearchPetsRequest).map((x) => x.request as StubRequestInfo<typeof SEARCH_PETS_ROUTE, unknown>);
}

export function clearSearchPetsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSearchPetsRequest);
}
