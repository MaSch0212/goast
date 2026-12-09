import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { opServer } from '../operations/service-2/op-server';
import { pathServer } from '../operations/service-2/path-server';
import { untagged } from '../operations/service-2/untagged';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { OpServerApiResponse, PathServerApiResponse, UntaggedApiResponse } from '../models/responses/service-2-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `untagged`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class Service2Service extends ApiBaseService {
  public untagged(context?: HttpContext): AbortablePromise<UntaggedApiResponse> {
    return untagged(createApiClient(this.http, () => this.rootUrl), context);
  }

  public pathServer(context?: HttpContext): AbortablePromise<PathServerApiResponse> {
    return pathServer(createApiClient(this.http, () => this.rootUrl), context);
  }

  public opServer(context?: HttpContext): AbortablePromise<OpServerApiResponse> {
    return opServer(createApiClient(this.http, () => this.rootUrl), context);
  }
}
