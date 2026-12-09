import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { createPet } from '../operations/pets/create-pet';
import { deletePet } from '../operations/pets/delete-pet';
import { getPet } from '../operations/pets/get-pet';
import { listPets } from '../operations/pets/list-pets';
import { searchPets } from '../operations/pets/search-pets';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { CreatePetApiResponse, DeletePetApiResponse, GetPetApiResponse, ListPetsApiResponse, SearchPetsApiResponse } from '../models/responses/pets-responses.model';
import type { CreatePetParams } from '../operations/pets/create-pet';
import type { DeletePetParams } from '../operations/pets/delete-pet';
import type { GetPetParams } from '../operations/pets/get-pet';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `listPets`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class PetsService extends ApiBaseService {
  public listPets(context?: HttpContext): AbortablePromise<ListPetsApiResponse> {
    return listPets(createApiClient(this.http, () => this.rootUrl), context);
  }

  public createPet(params: CreatePetParams, context?: HttpContext): AbortablePromise<CreatePetApiResponse> {
    return createPet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public getPet(params: GetPetParams, context?: HttpContext): AbortablePromise<GetPetApiResponse> {
    return getPet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public deletePet(params: DeletePetParams, context?: HttpContext): AbortablePromise<DeletePetApiResponse> {
    return deletePet(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public searchPets(context?: HttpContext): AbortablePromise<SearchPetsApiResponse> {
    return searchPets(createApiClient(this.http, () => this.rootUrl), context);
  }
}
