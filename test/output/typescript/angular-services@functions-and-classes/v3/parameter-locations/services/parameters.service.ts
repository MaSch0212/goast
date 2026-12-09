import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { allowEmptyValueParam } from '../operations/parameters/allow-empty-value-param';
import { cookieParams } from '../operations/parameters/cookie-params';
import { describedParams } from '../operations/parameters/described-params';
import { headerParams } from '../operations/parameters/header-params';
import { mixedParams } from '../operations/parameters/mixed-params';
import { queryParams } from '../operations/parameters/query-params';
import { reservedCharParam } from '../operations/parameters/reserved-char-param';
import { twoPathParams } from '../operations/parameters/two-path-params';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { AllowEmptyValueParamApiResponse, CookieParamsApiResponse, DescribedParamsApiResponse, HeaderParamsApiResponse, MixedParamsApiResponse, QueryParamsApiResponse, ReservedCharParamApiResponse, TwoPathParamsApiResponse } from '../models/responses/parameters-responses.model';
import type { AllowEmptyValueParamParams } from '../operations/parameters/allow-empty-value-param';
import type { CookieParamsParams } from '../operations/parameters/cookie-params';
import type { DescribedParamsParams } from '../operations/parameters/described-params';
import type { HeaderParamsParams } from '../operations/parameters/header-params';
import type { MixedParamsParams } from '../operations/parameters/mixed-params';
import type { QueryParamsParams } from '../operations/parameters/query-params';
import type { ReservedCharParamParams } from '../operations/parameters/reserved-char-param';
import type { TwoPathParamsParams } from '../operations/parameters/two-path-params';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `twoPathParams`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class ParametersService extends ApiBaseService {
  public twoPathParams(params: TwoPathParamsParams, context?: HttpContext): AbortablePromise<TwoPathParamsApiResponse> {
    return twoPathParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public queryParams(params: QueryParamsParams, context?: HttpContext): AbortablePromise<QueryParamsApiResponse> {
    return queryParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public headerParams(params: HeaderParamsParams, context?: HttpContext): AbortablePromise<HeaderParamsApiResponse> {
    return headerParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public cookieParams(params?: CookieParamsParams, context?: HttpContext): AbortablePromise<CookieParamsApiResponse> {
    return cookieParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public mixedParams(params: MixedParamsParams, context?: HttpContext): AbortablePromise<MixedParamsApiResponse> {
    return mixedParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public describedParams(params?: DescribedParamsParams, context?: HttpContext): AbortablePromise<DescribedParamsApiResponse> {
    return describedParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public allowEmptyValueParam(params?: AllowEmptyValueParamParams, context?: HttpContext): AbortablePromise<AllowEmptyValueParamApiResponse> {
    return allowEmptyValueParam(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public reservedCharParam(params?: ReservedCharParamParams, context?: HttpContext): AbortablePromise<ReservedCharParamApiResponse> {
    return reservedCharParam(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
