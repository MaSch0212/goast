import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { addPetNote } from '../operations/pets/add-pet-note';
import { createPet } from '../operations/pets/create-pet';
import { deletePet } from '../operations/pets/delete-pet';
import { getPet } from '../operations/pets/get-pet';
import { updatePet } from '../operations/pets/update-pet';
import { uploadPetPhoto } from '../operations/pets/upload-pet-photo';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { AddPetNoteApiResponse, CreatePetApiResponse, DeletePetApiResponse, GetPetApiResponse, UpdatePetApiResponse, UploadPetPhotoApiResponse } from '../models/responses/pets-responses.model';
import type { AddPetNoteParams } from '../operations/pets/add-pet-note';
import type { CreatePetParams } from '../operations/pets/create-pet';
import type { DeletePetParams } from '../operations/pets/delete-pet';
import type { GetPetParams } from '../operations/pets/get-pet';
import type { UpdatePetParams } from '../operations/pets/update-pet';
import type { UploadPetPhotoParams } from '../operations/pets/upload-pet-photo';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `getPet`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class PetsService extends ApiBaseService {
  public getPet(params: GetPetParams, context?: HttpContext): AbortablePromise<GetPetApiResponse> {
    return getPet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public updatePet(params: UpdatePetParams, context?: HttpContext): AbortablePromise<UpdatePetApiResponse> {
    return updatePet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public deletePet(params: DeletePetParams, context?: HttpContext): AbortablePromise<DeletePetApiResponse> {
    return deletePet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public createPet(params: CreatePetParams, context?: HttpContext): AbortablePromise<CreatePetApiResponse> {
    return createPet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public uploadPetPhoto(params: UploadPetPhotoParams, context?: HttpContext): AbortablePromise<UploadPetPhotoApiResponse> {
    return uploadPetPhoto(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public addPetNote(params: AddPetNoteParams, context?: HttpContext): AbortablePromise<AddPetNoteApiResponse> {
    return addPetNote(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
