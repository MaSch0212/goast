import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { anyBody } from '../operations/bodies/any-body';
import { arrayJsonBody } from '../operations/bodies/array-json-body';
import { binaryBody } from '../operations/bodies/binary-body';
import { describedBody } from '../operations/bodies/described-body';
import { formBody } from '../operations/bodies/form-body';
import { inlineJsonBody } from '../operations/bodies/inline-json-body';
import { jsonBody } from '../operations/bodies/json-body';
import { multiContentBody } from '../operations/bodies/multi-content-body';
import { optionalJsonBody } from '../operations/bodies/optional-json-body';
import { primitiveJsonBody } from '../operations/bodies/primitive-json-body';
import { refBody } from '../operations/bodies/ref-body';
import { textBody } from '../operations/bodies/text-body';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { AnyBodyApiResponse, ArrayJsonBodyApiResponse, BinaryBodyApiResponse, DescribedBodyApiResponse, FormBodyApiResponse, InlineJsonBodyApiResponse, JsonBodyApiResponse, MultiContentBodyApiResponse, OptionalJsonBodyApiResponse, PrimitiveJsonBodyApiResponse, RefBodyApiResponse, TextBodyApiResponse } from '../models/responses/bodies-responses.model';
import type { AnyBodyParams } from '../operations/bodies/any-body';
import type { ArrayJsonBodyParams } from '../operations/bodies/array-json-body';
import type { BinaryBodyParams } from '../operations/bodies/binary-body';
import type { DescribedBodyParams } from '../operations/bodies/described-body';
import type { FormBodyParams } from '../operations/bodies/form-body';
import type { InlineJsonBodyParams } from '../operations/bodies/inline-json-body';
import type { JsonBodyParams } from '../operations/bodies/json-body';
import type { MultiContentBodyParams } from '../operations/bodies/multi-content-body';
import type { OptionalJsonBodyParams } from '../operations/bodies/optional-json-body';
import type { PrimitiveJsonBodyParams } from '../operations/bodies/primitive-json-body';
import type { RefBodyParams } from '../operations/bodies/ref-body';
import type { TextBodyParams } from '../operations/bodies/text-body';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `jsonBody`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class BodiesService extends ApiBaseService {
  public jsonBody(params: JsonBodyParams, context?: HttpContext): AbortablePromise<JsonBodyApiResponse> {
    return jsonBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public optionalJsonBody(params?: OptionalJsonBodyParams, context?: HttpContext): AbortablePromise<OptionalJsonBodyApiResponse> {
    return optionalJsonBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public inlineJsonBody(params: InlineJsonBodyParams, context?: HttpContext): AbortablePromise<InlineJsonBodyApiResponse> {
    return inlineJsonBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public arrayJsonBody(params: ArrayJsonBodyParams, context?: HttpContext): AbortablePromise<ArrayJsonBodyApiResponse> {
    return arrayJsonBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public primitiveJsonBody(params: PrimitiveJsonBodyParams, context?: HttpContext): AbortablePromise<PrimitiveJsonBodyApiResponse> {
    return primitiveJsonBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public textBody(params: TextBodyParams, context?: HttpContext): AbortablePromise<TextBodyApiResponse> {
    return textBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public binaryBody(params: BinaryBodyParams, context?: HttpContext): AbortablePromise<BinaryBodyApiResponse> {
    return binaryBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public anyBody(params: AnyBodyParams, context?: HttpContext): AbortablePromise<AnyBodyApiResponse> {
    return anyBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public multiContentBody(params: MultiContentBodyParams, context?: HttpContext): AbortablePromise<MultiContentBodyApiResponse> {
    return multiContentBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public formBody(params: FormBodyParams, context?: HttpContext): AbortablePromise<FormBodyApiResponse> {
    return formBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public describedBody(params: DescribedBodyParams, context?: HttpContext): AbortablePromise<DescribedBodyApiResponse> {
    return describedBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public refBody(params: RefBodyParams, context?: HttpContext): AbortablePromise<RefBodyApiResponse> {
    return refBody(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
