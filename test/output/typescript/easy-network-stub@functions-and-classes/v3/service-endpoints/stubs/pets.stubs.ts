import { clearCreatePetRequests, createPetRequests, stubCreatePet } from './pets/create-pet.stubs';
import { clearDeletePetRequests, deletePetRequests, stubDeletePet } from './pets/delete-pet.stubs';
import { clearGetPetRequests, getPetRequests, stubGetPet } from './pets/get-pet.stubs';
import { clearListPetsRequests, listPetsRequests, stubListPets } from './pets/list-pets.stubs';
import { clearSearchPetsRequests, searchPetsRequests, stubSearchPets } from './pets/search-pets.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubListPets`) with an `EasyNetworkStubWrapper`.
 */
export class PetsStubs extends EasyNetworkStubBase {
  public get listPetsRequests(): ReturnType<typeof listPetsRequests> {
    return listPetsRequests(this.stubWrapper);
  }
  public get createPetRequests(): ReturnType<typeof createPetRequests> {
    return createPetRequests(this.stubWrapper);
  }
  public get getPetRequests(): ReturnType<typeof getPetRequests> {
    return getPetRequests(this.stubWrapper);
  }
  public get deletePetRequests(): ReturnType<typeof deletePetRequests> {
    return deletePetRequests(this.stubWrapper);
  }
  public get searchPetsRequests(): ReturnType<typeof searchPetsRequests> {
    return searchPetsRequests(this.stubWrapper);
  }

  public stubListPets(response: Parameters<typeof stubListPets>[1]): this {
    stubListPets(this.stubWrapper, response);
    return this;
  }

  public stubCreatePet(response: Parameters<typeof stubCreatePet>[1]): this {
    stubCreatePet(this.stubWrapper, response);
    return this;
  }

  public stubGetPet(response: Parameters<typeof stubGetPet>[1]): this {
    stubGetPet(this.stubWrapper, response);
    return this;
  }

  public stubDeletePet(response: Parameters<typeof stubDeletePet>[1]): this {
    stubDeletePet(this.stubWrapper, response);
    return this;
  }

  public stubSearchPets(response: Parameters<typeof stubSearchPets>[1]): this {
    stubSearchPets(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearListPetsRequests(this.stubWrapper);
    clearCreatePetRequests(this.stubWrapper);
    clearGetPetRequests(this.stubWrapper);
    clearDeletePetRequests(this.stubWrapper);
    clearSearchPetsRequests(this.stubWrapper);
    super.reset();
  }
}
