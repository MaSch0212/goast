import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { createPet } from '../operations/service-1/create-pet';
import { getOwner } from '../operations/service-1/get-owner';
import { listPets } from '../operations/service-1/list-pets';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { CreatePetApiResponse, GetOwnerApiResponse, ListPetsApiResponse } from '../models/responses/service-1-responses.model';
import type { CreatePetParams } from '../operations/service-1/create-pet';
import type { GetOwnerParams } from '../operations/service-1/get-owner';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `getOwner`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class Service1Service extends ApiBaseService {
  public getOwner(params: GetOwnerParams, context?: HttpContext): AbortablePromise<GetOwnerApiResponse> {
    return getOwner(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public listPets(context?: HttpContext): AbortablePromise<ListPetsApiResponse> {
    return listPets(createApiClient(this.http, () => this.rootUrl), context);
  }

  public createPet(params: CreatePetParams, context?: HttpContext): AbortablePromise<CreatePetApiResponse> {
    return createPet(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
