import { clearCreatePetRequests, createPetRequests, stubCreatePet } from './service-1/create-pet.stubs';
import { clearGetOwnerRequests, getOwnerRequests, stubGetOwner } from './service-1/get-owner.stubs';
import { clearListPetsRequests, listPetsRequests, stubListPets } from './service-1/list-pets.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubGetOwner`) with an `EasyNetworkStubWrapper`.
 */
export class Service1Stubs extends EasyNetworkStubBase {
  public get getOwnerRequests(): ReturnType<typeof getOwnerRequests> {
    return getOwnerRequests(this.stubWrapper);
  }
  public get listPetsRequests(): ReturnType<typeof listPetsRequests> {
    return listPetsRequests(this.stubWrapper);
  }
  public get createPetRequests(): ReturnType<typeof createPetRequests> {
    return createPetRequests(this.stubWrapper);
  }

  public stubGetOwner(response: Parameters<typeof stubGetOwner>[1]): this {
    stubGetOwner(this.stubWrapper, response);
    return this;
  }

  public stubListPets(response: Parameters<typeof stubListPets>[1]): this {
    stubListPets(this.stubWrapper, response);
    return this;
  }

  public stubCreatePet(response: Parameters<typeof stubCreatePet>[1]): this {
    stubCreatePet(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearGetOwnerRequests(this.stubWrapper);
    clearListPetsRequests(this.stubWrapper);
    clearCreatePetRequests(this.stubWrapper);
    super.reset();
  }
}
