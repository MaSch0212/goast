import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { allLocations } from '../operations/params/all-locations';
import { getEncoded } from '../operations/params/get-encoded';
import { pathStyleSimple } from '../operations/params/path-style-simple';
import { styleMatrix } from '../operations/params/style-matrix';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { AllLocationsApiResponse, GetEncodedApiResponse, PathStyleSimpleApiResponse, StyleMatrixApiResponse } from '../models/responses/params-responses.model';
import type { AllLocationsParams } from '../operations/params/all-locations';
import type { GetEncodedParams } from '../operations/params/get-encoded';
import type { PathStyleSimpleParams } from '../operations/params/path-style-simple';
import type { StyleMatrixParams } from '../operations/params/style-matrix';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `allLocations`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class ParamsService extends ApiBaseService {
  public allLocations(params: AllLocationsParams, context?: HttpContext): AbortablePromise<AllLocationsApiResponse> {
    return allLocations(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public styleMatrix(params?: StyleMatrixParams, context?: HttpContext): AbortablePromise<StyleMatrixApiResponse> {
    return styleMatrix(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public pathStyleSimple(params: PathStyleSimpleParams, context?: HttpContext): AbortablePromise<PathStyleSimpleApiResponse> {
    return pathStyleSimple(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public getEncoded(params: GetEncodedParams, context?: HttpContext): AbortablePromise<GetEncodedApiResponse> {
    return getEncoded(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
