import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { listThings } from '../operations/service-1/list-things';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { ListThingsApiResponse } from '../models/responses/service-1-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `listThings`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class Service1Service extends ApiBaseService {
  public listThings(context?: HttpContext): AbortablePromise<ListThingsApiResponse> {
    return listThings(createApiClient(this.http, () => this.rootUrl), context);
  }
}
