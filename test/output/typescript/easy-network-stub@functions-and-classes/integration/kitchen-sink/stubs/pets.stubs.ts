import { addPetNoteRequests, clearAddPetNoteRequests, stubAddPetNote } from './pets/add-pet-note.stubs';
import { clearCreatePetRequests, createPetRequests, stubCreatePet } from './pets/create-pet.stubs';
import { clearDeletePetRequests, deletePetRequests, stubDeletePet } from './pets/delete-pet.stubs';
import { clearGetPetRequests, getPetRequests, stubGetPet } from './pets/get-pet.stubs';
import { clearUpdatePetRequests, stubUpdatePet, updatePetRequests } from './pets/update-pet.stubs';
import { clearUploadPetPhotoRequests, stubUploadPetPhoto, uploadPetPhotoRequests } from './pets/upload-pet-photo.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubGetPet`) with an `EasyNetworkStubWrapper`.
 */
export class PetsStubs extends EasyNetworkStubBase {
  public get getPetRequests(): ReturnType<typeof getPetRequests> {
    return getPetRequests(this.stubWrapper);
  }
  public get updatePetRequests(): ReturnType<typeof updatePetRequests> {
    return updatePetRequests(this.stubWrapper);
  }
  public get deletePetRequests(): ReturnType<typeof deletePetRequests> {
    return deletePetRequests(this.stubWrapper);
  }
  public get createPetRequests(): ReturnType<typeof createPetRequests> {
    return createPetRequests(this.stubWrapper);
  }
  public get uploadPetPhotoRequests(): ReturnType<typeof uploadPetPhotoRequests> {
    return uploadPetPhotoRequests(this.stubWrapper);
  }
  public get addPetNoteRequests(): ReturnType<typeof addPetNoteRequests> {
    return addPetNoteRequests(this.stubWrapper);
  }

  public stubGetPet(response: Parameters<typeof stubGetPet>[1]): this {
    stubGetPet(this.stubWrapper, response);
    return this;
  }

  public stubUpdatePet(response: Parameters<typeof stubUpdatePet>[1]): this {
    stubUpdatePet(this.stubWrapper, response);
    return this;
  }

  public stubDeletePet(response: Parameters<typeof stubDeletePet>[1]): this {
    stubDeletePet(this.stubWrapper, response);
    return this;
  }

  public stubCreatePet(response: Parameters<typeof stubCreatePet>[1]): this {
    stubCreatePet(this.stubWrapper, response);
    return this;
  }

  public stubUploadPetPhoto(response: Parameters<typeof stubUploadPetPhoto>[1]): this {
    stubUploadPetPhoto(this.stubWrapper, response);
    return this;
  }

  public stubAddPetNote(response: Parameters<typeof stubAddPetNote>[1]): this {
    stubAddPetNote(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearGetPetRequests(this.stubWrapper);
    clearUpdatePetRequests(this.stubWrapper);
    clearDeletePetRequests(this.stubWrapper);
    clearCreatePetRequests(this.stubWrapper);
    clearUploadPetPhotoRequests(this.stubWrapper);
    clearAddPetNoteRequests(this.stubWrapper);
    super.reset();
  }
}
