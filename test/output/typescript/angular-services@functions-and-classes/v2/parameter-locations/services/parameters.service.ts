import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { bodyParam } from '../operations/parameters/body-param';
import { fileUpload } from '../operations/parameters/file-upload';
import { formDataParams } from '../operations/parameters/form-data-params';
import { queryParams } from '../operations/parameters/query-params';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { BodyParamApiResponse, FileUploadApiResponse, FormDataParamsApiResponse, QueryParamsApiResponse } from '../models/responses/parameters-responses.model';
import type { BodyParamParams } from '../operations/parameters/body-param';
import type { FileUploadParams } from '../operations/parameters/file-upload';
import type { FormDataParamsParams } from '../operations/parameters/form-data-params';
import type { QueryParamsParams } from '../operations/parameters/query-params';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `bodyParam`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class ParametersService extends ApiBaseService {
  public bodyParam(params: BodyParamParams, context?: HttpContext): AbortablePromise<BodyParamApiResponse> {
    return bodyParam(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public formDataParams(params?: FormDataParamsParams, context?: HttpContext): AbortablePromise<FormDataParamsApiResponse> {
    return formDataParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public fileUpload(params?: FileUploadParams, context?: HttpContext): AbortablePromise<FileUploadApiResponse> {
    return fileUpload(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public queryParams(params?: QueryParamsParams, context?: HttpContext): AbortablePromise<QueryParamsApiResponse> {
    return queryParams(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
