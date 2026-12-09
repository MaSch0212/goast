import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { deepObject } from '../operations/styles/deep-object';
import { formArrayNoExplode } from '../operations/styles/form-array-no-explode';
import { formArray } from '../operations/styles/form-array';
import { formObject } from '../operations/styles/form-object';
import { labelPath } from '../operations/styles/label-path';
import { matrixPath } from '../operations/styles/matrix-path';
import { pipeDelimited } from '../operations/styles/pipe-delimited';
import { simpleHeader } from '../operations/styles/simple-header';
import { simplePath } from '../operations/styles/simple-path';
import { spaceDelimited } from '../operations/styles/space-delimited';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { DeepObjectApiResponse, FormArrayApiResponse, FormArrayNoExplodeApiResponse, FormObjectApiResponse, LabelPathApiResponse, MatrixPathApiResponse, PipeDelimitedApiResponse, SimpleHeaderApiResponse, SimplePathApiResponse, SpaceDelimitedApiResponse } from '../models/responses/styles-responses.model';
import type { DeepObjectParams } from '../operations/styles/deep-object';
import type { FormArrayNoExplodeParams } from '../operations/styles/form-array-no-explode';
import type { FormArrayParams } from '../operations/styles/form-array';
import type { FormObjectParams } from '../operations/styles/form-object';
import type { LabelPathParams } from '../operations/styles/label-path';
import type { MatrixPathParams } from '../operations/styles/matrix-path';
import type { PipeDelimitedParams } from '../operations/styles/pipe-delimited';
import type { SimpleHeaderParams } from '../operations/styles/simple-header';
import type { SimplePathParams } from '../operations/styles/simple-path';
import type { SpaceDelimitedParams } from '../operations/styles/space-delimited';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `formArray`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class StylesService extends ApiBaseService {
  public formArray(params?: FormArrayParams, context?: HttpContext): AbortablePromise<FormArrayApiResponse> {
    return formArray(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public formArrayNoExplode(params?: FormArrayNoExplodeParams, context?: HttpContext): AbortablePromise<FormArrayNoExplodeApiResponse> {
    return formArrayNoExplode(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public formObject(params?: FormObjectParams, context?: HttpContext): AbortablePromise<FormObjectApiResponse> {
    return formObject(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public spaceDelimited(params?: SpaceDelimitedParams, context?: HttpContext): AbortablePromise<SpaceDelimitedApiResponse> {
    return spaceDelimited(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public pipeDelimited(params?: PipeDelimitedParams, context?: HttpContext): AbortablePromise<PipeDelimitedApiResponse> {
    return pipeDelimited(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public deepObject(params?: DeepObjectParams, context?: HttpContext): AbortablePromise<DeepObjectApiResponse> {
    return deepObject(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public simplePath(params: SimplePathParams, context?: HttpContext): AbortablePromise<SimplePathApiResponse> {
    return simplePath(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public labelPath(params: LabelPathParams, context?: HttpContext): AbortablePromise<LabelPathApiResponse> {
    return labelPath(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public matrixPath(params: MatrixPathParams, context?: HttpContext): AbortablePromise<MatrixPathApiResponse> {
    return matrixPath(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public simpleHeader(params?: SimpleHeaderParams, context?: HttpContext): AbortablePromise<SimpleHeaderApiResponse> {
    return simpleHeader(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
