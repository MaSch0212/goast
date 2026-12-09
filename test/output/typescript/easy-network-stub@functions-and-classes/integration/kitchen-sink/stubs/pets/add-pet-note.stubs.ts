import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { Pet } from '../../models/pet';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const ADD_PET_NOTE_ROUTE = 'pets/{id:string}/note' as const;

const addPetNoteResponder = getStubResponder<{
    200: Pet;
    401: never;
    403: never;
    500: never;
  }>();

function isAddPetNoteRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === ADD_PET_NOTE_ROUTE;
}

export function stubAddPetNote(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    string,
    typeof ADD_PET_NOTE_ROUTE,
    typeof addPetNoteResponder
  >): StubHandle {
  return stub.stub2<string>()(
    'POST',
    ADD_PET_NOTE_ROUTE,
    async (request) => {
      throw await response(addPetNoteResponder, request);
    }
  );
}

export function addPetNoteRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof ADD_PET_NOTE_ROUTE, string>)[] {
  return stub.requests.filter(isAddPetNoteRequest).map((x) => x.request as StubRequestInfo<typeof ADD_PET_NOTE_ROUTE, string>);
}

export function clearAddPetNoteRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isAddPetNoteRequest);
}
