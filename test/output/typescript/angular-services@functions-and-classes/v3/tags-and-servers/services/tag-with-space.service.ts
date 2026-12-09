import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { tagWithSpace } from '../operations/tag-with-space/tag-with-space';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { TagWithSpaceApiResponse } from '../models/responses/tag-with-space-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `tagWithSpace`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class TagWithSpaceService extends ApiBaseService {
  public tagWithSpace(context?: HttpContext): AbortablePromise<TagWithSpaceApiResponse> {
    return tagWithSpace(createApiClient(this.http, () => this.rootUrl), context);
  }
}
