import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { oneTag } from '../operations/alpha/one-tag';
import { sharedTag } from '../operations/alpha/shared-tag';
import { twoTags } from '../operations/alpha/two-tags';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { OneTagApiResponse, SharedTagApiResponse, TwoTagsApiResponse } from '../models/responses/alpha-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * The Alpha tag.
 *
 * @deprecated Use the endpoint functions instead (e.g. `oneTag`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class AlphaService extends ApiBaseService {
  public oneTag(context?: HttpContext): AbortablePromise<OneTagApiResponse> {
    return oneTag(createApiClient(this.http, () => this.rootUrl), context);
  }

  public twoTags(context?: HttpContext): AbortablePromise<TwoTagsApiResponse> {
    return twoTags(createApiClient(this.http, () => this.rootUrl), context);
  }

  public sharedTag(context?: HttpContext): AbortablePromise<SharedTagApiResponse> {
    return sharedTag(createApiClient(this.http, () => this.rootUrl), context);
  }
}
