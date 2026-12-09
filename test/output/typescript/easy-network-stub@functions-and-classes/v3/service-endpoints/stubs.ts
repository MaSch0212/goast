import { EasyNetworkStub } from 'easy-network-stub';

import { PetsStubs } from './stubs/pets.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { PetsStubs } from './stubs/pets.stubs';
export { clearCreatePetRequests, createPetRequests, stubCreatePet } from './stubs/pets/create-pet.stubs';
export { clearDeletePetRequests, deletePetRequests, stubDeletePet } from './stubs/pets/delete-pet.stubs';
export { clearGetPetRequests, getPetRequests, stubGetPet } from './stubs/pets/get-pet.stubs';
export { clearListPetsRequests, listPetsRequests, stubListPets } from './stubs/pets/list-pets.stubs';
export { clearSearchPetsRequests, searchPetsRequests, stubSearchPets } from './stubs/pets/search-pets.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, PetsStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _pets?: EasyNetworkStubGroup<PetsStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get pets(): EasyNetworkStubGroup<PetsStubs, this> {
    return this._pets ??= createEasyNetworkStubGroup(this, this._stubWrapper, PetsStubs);
  }

  public resetStubs(): this {
    this._pets?.reset();
    return this;
  }
}
