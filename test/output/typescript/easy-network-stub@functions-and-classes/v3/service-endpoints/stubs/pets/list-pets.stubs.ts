import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Pet } from '../../models/pet';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const LIST_PETS_ROUTE = 'pets' as const;

const listPetsResponder = getStubResponder<{
    200: (Pet)[];
    401: never;
    403: never;
    500: never;
  }>();

function isListPetsRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === LIST_PETS_ROUTE;
}

export function stubListPets(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof LIST_PETS_ROUTE,
    typeof listPetsResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    LIST_PETS_ROUTE,
    async (request) => {
      throw await response(listPetsResponder, request);
    }
  );
}

export function listPetsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof LIST_PETS_ROUTE, unknown>)[] {
  return stub.requests.filter(isListPetsRequest).map((x) => x.request as StubRequestInfo<typeof LIST_PETS_ROUTE, unknown>);
}

export function clearListPetsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isListPetsRequest);
}
