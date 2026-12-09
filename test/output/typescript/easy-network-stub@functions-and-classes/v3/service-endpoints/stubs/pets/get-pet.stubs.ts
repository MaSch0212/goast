import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Pet } from '../../models/pet';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const GET_PET_ROUTE = 'pets/{id:string}' as const;

const getPetResponder = getStubResponder<{
    200: Pet;
    401: never;
    403: never;
    404: never;
    500: never;
  }>();

function isGetPetRequest(item: StubRequestItem): boolean {
  return item.method === 'GET' && item.route === GET_PET_ROUTE;
}

export function stubGetPet(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof GET_PET_ROUTE,
    typeof getPetResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'GET',
    GET_PET_ROUTE,
    async (request) => {
      throw await response(getPetResponder, request);
    }
  );
}

export function getPetRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof GET_PET_ROUTE, unknown>)[] {
  return stub.requests.filter(isGetPetRequest).map((x) => x.request as StubRequestInfo<typeof GET_PET_ROUTE, unknown>);
}

export function clearGetPetRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isGetPetRequest);
}
