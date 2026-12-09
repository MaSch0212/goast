import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { caseVariety } from '../operations/paths/case-variety';
import { overlapLiteral } from '../operations/paths/overlap-literal';
import { overlapTemplated } from '../operations/paths/overlap-templated';
import { paramOnlyPath } from '../operations/paths/param-only-path';
import { threeParams } from '../operations/paths/three-params';
import { trailingSlash } from '../operations/paths/trailing-slash';
import { veryDeepPath } from '../operations/paths/very-deep-path';
import { withAt } from '../operations/paths/with-at';
import { withColon } from '../operations/paths/with-colon';
import { withDash } from '../operations/paths/with-dash';
import { withDot } from '../operations/paths/with-dot';
import { withTilde } from '../operations/paths/with-tilde';
import { withUnderscore } from '../operations/paths/with-underscore';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { CaseVarietyApiResponse, OverlapLiteralApiResponse, OverlapTemplatedApiResponse, ParamOnlyPathApiResponse, ThreeParamsApiResponse, TrailingSlashApiResponse, VeryDeepPathApiResponse, WithAtApiResponse, WithColonApiResponse, WithDashApiResponse, WithDotApiResponse, WithTildeApiResponse, WithUnderscoreApiResponse } from '../models/responses/paths-responses.model';
import type { OverlapTemplatedParams } from '../operations/paths/overlap-templated';
import type { ParamOnlyPathParams } from '../operations/paths/param-only-path';
import type { ThreeParamsParams } from '../operations/paths/three-params';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `overlapTemplated`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class PathsService extends ApiBaseService {
  public overlapTemplated(params: OverlapTemplatedParams, context?: HttpContext): AbortablePromise<OverlapTemplatedApiResponse> {
    return overlapTemplated(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public overlapLiteral(context?: HttpContext): AbortablePromise<OverlapLiteralApiResponse> {
    return overlapLiteral(createApiClient(this.http, () => this.rootUrl), context);
  }

  public withDot(context?: HttpContext): AbortablePromise<WithDotApiResponse> {
    return withDot(createApiClient(this.http, () => this.rootUrl), context);
  }

  public withDash(context?: HttpContext): AbortablePromise<WithDashApiResponse> {
    return withDash(createApiClient(this.http, () => this.rootUrl), context);
  }

  public withUnderscore(context?: HttpContext): AbortablePromise<WithUnderscoreApiResponse> {
    return withUnderscore(createApiClient(this.http, () => this.rootUrl), context);
  }

  public withTilde(context?: HttpContext): AbortablePromise<WithTildeApiResponse> {
    return withTilde(createApiClient(this.http, () => this.rootUrl), context);
  }

  public withColon(context?: HttpContext): AbortablePromise<WithColonApiResponse> {
    return withColon(createApiClient(this.http, () => this.rootUrl), context);
  }

  public withAt(context?: HttpContext): AbortablePromise<WithAtApiResponse> {
    return withAt(createApiClient(this.http, () => this.rootUrl), context);
  }

  public trailingSlash(context?: HttpContext): AbortablePromise<TrailingSlashApiResponse> {
    return trailingSlash(createApiClient(this.http, () => this.rootUrl), context);
  }

  public paramOnlyPath(params: ParamOnlyPathParams, context?: HttpContext): AbortablePromise<ParamOnlyPathApiResponse> {
    return paramOnlyPath(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public threeParams(params: ThreeParamsParams, context?: HttpContext): AbortablePromise<ThreeParamsApiResponse> {
    return threeParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public caseVariety(context?: HttpContext): AbortablePromise<CaseVarietyApiResponse> {
    return caseVariety(createApiClient(this.http, () => this.rootUrl), context);
  }

  public veryDeepPath(context?: HttpContext): AbortablePromise<VeryDeepPathApiResponse> {
    return veryDeepPath(createApiClient(this.http, () => this.rootUrl), context);
  }
}
