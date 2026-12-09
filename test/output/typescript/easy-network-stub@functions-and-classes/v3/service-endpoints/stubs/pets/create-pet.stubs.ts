import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Pet } from '../../models/pet';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const CREATE_PET_ROUTE = 'pets' as const;

const createPetResponder = getStubResponder<{
    201: Pet;
    400: never;
    401: never;
    403: never;
    500: never;
  }>();

function isCreatePetRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === CREATE_PET_ROUTE;
}

export function stubCreatePet(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Pet,
    typeof CREATE_PET_ROUTE,
    typeof createPetResponder
  >): StubHandle {
  return stub.stub2<Pet>()(
    'POST',
    CREATE_PET_ROUTE,
    async (request) => {
      throw await response(createPetResponder, request);
    }
  );
}

export function createPetRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof CREATE_PET_ROUTE, Pet>)[] {
  return stub.requests.filter(isCreatePetRequest).map((x) => x.request as StubRequestInfo<typeof CREATE_PET_ROUTE, Pet>);
}

export function clearCreatePetRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isCreatePetRequest);
}
