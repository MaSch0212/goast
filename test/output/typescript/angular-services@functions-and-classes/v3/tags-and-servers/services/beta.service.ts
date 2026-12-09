import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { twoTags } from '../operations/alpha/two-tags';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { TwoTagsApiResponse } from '../models/responses/beta-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `twoTags`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class BetaService extends ApiBaseService {
  public twoTags(context?: HttpContext): AbortablePromise<TwoTagsApiResponse> {
    return twoTags(createApiClient(this.http, () => this.rootUrl), context);
  }
}
