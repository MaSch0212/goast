import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { deprecatedOpNoDesc } from '../operations/deprecation/deprecated-op-no-desc';
import { deprecatedOp } from '../operations/deprecation/deprecated-op';
import { deprecatedParams } from '../operations/deprecation/deprecated-params';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { DeprecatedOpApiResponse, DeprecatedOpNoDescApiResponse, DeprecatedParamsApiResponse } from '../models/responses/deprecation-responses.model';
import type { DeprecatedParamsParams } from '../operations/deprecation/deprecated-params';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `deprecatedOp`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class DeprecationService extends ApiBaseService {
  /**
   * This operation is deprecated.
   *
   * @deprecated
   */
  public deprecatedOp(context?: HttpContext): AbortablePromise<DeprecatedOpApiResponse> {
    return deprecatedOp(createApiClient(this.http, () => this.rootUrl), context);
  }

  /**
   * @deprecated
   */
  public deprecatedOpNoDesc(context?: HttpContext): AbortablePromise<DeprecatedOpNoDescApiResponse> {
    return deprecatedOpNoDesc(createApiClient(this.http, () => this.rootUrl), context);
  }

  public deprecatedParams(params?: DeprecatedParamsParams, context?: HttpContext): AbortablePromise<DeprecatedParamsApiResponse> {
    return deprecatedParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
