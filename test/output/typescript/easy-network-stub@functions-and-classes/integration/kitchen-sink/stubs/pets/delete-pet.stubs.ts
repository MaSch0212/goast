import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const DELETE_PET_ROUTE = 'pets/{id:string}' as const;

const deletePetResponder = getStubResponder<{
    204: never;
    401: never;
    403: never;
    500: never;
  }>();

function isDeletePetRequest(item: StubRequestItem): boolean {
  return item.method === 'DELETE' && item.route === DELETE_PET_ROUTE;
}

export function stubDeletePet(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof DELETE_PET_ROUTE,
    typeof deletePetResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'DELETE',
    DELETE_PET_ROUTE,
    async (request) => {
      throw await response(deletePetResponder, request);
    }
  );
}

export function deletePetRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof DELETE_PET_ROUTE, unknown>)[] {
  return stub.requests.filter(isDeletePetRequest).map((x) => x.request as StubRequestInfo<typeof DELETE_PET_ROUTE, unknown>);
}

export function clearDeletePetRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isDeletePetRequest);
}
