import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { inheritsAndAdds } from '../operations/inheritance/inherits-and-adds';
import { inheritsParams } from '../operations/inheritance/inherits-params';
import { overridesParam } from '../operations/inheritance/overrides-param';
import { refParam } from '../operations/inheritance/ref-param';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { InheritsAndAddsApiResponse, InheritsParamsApiResponse, OverridesParamApiResponse, RefParamApiResponse } from '../models/responses/inheritance-responses.model';
import type { InheritsAndAddsParams } from '../operations/inheritance/inherits-and-adds';
import type { InheritsParamsParams } from '../operations/inheritance/inherits-params';
import type { OverridesParamParams } from '../operations/inheritance/overrides-param';
import type { RefParamParams } from '../operations/inheritance/ref-param';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `inheritsParams`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class InheritanceService extends ApiBaseService {
  public inheritsParams(params: InheritsParamsParams, context?: HttpContext): AbortablePromise<InheritsParamsApiResponse> {
    return inheritsParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public inheritsAndAdds(params: InheritsAndAddsParams, context?: HttpContext): AbortablePromise<InheritsAndAddsApiResponse> {
    return inheritsAndAdds(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public overridesParam(params: OverridesParamParams, context?: HttpContext): AbortablePromise<OverridesParamApiResponse> {
    return overridesParam(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public refParam(params: RefParamParams, context?: HttpContext): AbortablePromise<RefParamApiResponse> {
    return refParam(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
