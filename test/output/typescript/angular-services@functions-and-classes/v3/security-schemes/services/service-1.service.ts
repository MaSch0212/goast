import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { andSecurity } from '../operations/service-1/and-security';
import { inheritsSecurity } from '../operations/service-1/inherits-security';
import { multiSecurity } from '../operations/service-1/multi-security';
import { noSecurity } from '../operations/service-1/no-security';
import { overridesSecurity } from '../operations/service-1/overrides-security';
import { scopedSecurity } from '../operations/service-1/scoped-security';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { AndSecurityApiResponse, InheritsSecurityApiResponse, MultiSecurityApiResponse, NoSecurityApiResponse, OverridesSecurityApiResponse, ScopedSecurityApiResponse } from '../models/responses/service-1-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `inheritsSecurity`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class Service1Service extends ApiBaseService {
  public inheritsSecurity(context?: HttpContext): AbortablePromise<InheritsSecurityApiResponse> {
    return inheritsSecurity(createApiClient(this.http, () => this.rootUrl), context);
  }

  public overridesSecurity(context?: HttpContext): AbortablePromise<OverridesSecurityApiResponse> {
    return overridesSecurity(createApiClient(this.http, () => this.rootUrl), context);
  }

  public noSecurity(context?: HttpContext): AbortablePromise<NoSecurityApiResponse> {
    return noSecurity(createApiClient(this.http, () => this.rootUrl), context);
  }

  public multiSecurity(context?: HttpContext): AbortablePromise<MultiSecurityApiResponse> {
    return multiSecurity(createApiClient(this.http, () => this.rootUrl), context);
  }

  public andSecurity(context?: HttpContext): AbortablePromise<AndSecurityApiResponse> {
    return andSecurity(createApiClient(this.http, () => this.rootUrl), context);
  }

  public scopedSecurity(context?: HttpContext): AbortablePromise<ScopedSecurityApiResponse> {
    return scopedSecurity(createApiClient(this.http, () => this.rootUrl), context);
  }
}
