import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { PetUpdate } from '../../models/pet-update';
import type { Pet } from '../../models/pet';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const UPDATE_PET_ROUTE = 'pets/{id:string}' as const;

const updatePetResponder = getStubResponder<{
    200: Pet;
    401: never;
    403: never;
    500: never;
  }>();

function isUpdatePetRequest(item: StubRequestItem): boolean {
  return item.method === 'PUT' && item.route === UPDATE_PET_ROUTE;
}

export function stubUpdatePet(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    PetUpdate,
    typeof UPDATE_PET_ROUTE,
    typeof updatePetResponder
  >): StubHandle {
  return stub.stub2<PetUpdate>()(
    'PUT',
    UPDATE_PET_ROUTE,
    async (request) => {
      throw await response(updatePetResponder, request);
    }
  );
}

export function updatePetRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof UPDATE_PET_ROUTE, PetUpdate>)[] {
  return stub.requests.filter(isUpdatePetRequest).map((x) => x.request as StubRequestInfo<typeof UPDATE_PET_ROUTE, PetUpdate>);
}

export function clearUpdatePetRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isUpdatePetRequest);
}
