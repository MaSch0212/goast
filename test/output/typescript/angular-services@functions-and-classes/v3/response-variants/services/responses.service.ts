import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { arrayResponse } from '../operations/responses/array-response';
import { emptyBody200 } from '../operations/responses/empty-body-200';
import { errorCodes } from '../operations/responses/error-codes';
import { mixedExactAndRange } from '../operations/responses/mixed-exact-and-range';
import { multiContentResponse } from '../operations/responses/multi-content-response';
import { noContent } from '../operations/responses/no-content';
import { onlyDefault } from '../operations/responses/only-default';
import { primitiveResponse } from '../operations/responses/primitive-response';
import { rangeCodes } from '../operations/responses/range-codes';
import { refResponse } from '../operations/responses/ref-response';
import { successAndDefault } from '../operations/responses/success-and-default';
import { twoSuccessCodes } from '../operations/responses/two-success-codes';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { ArrayResponseApiResponse, EmptyBody200ApiResponse, ErrorCodesApiResponse, MixedExactAndRangeApiResponse, MultiContentResponseApiResponse, NoContentApiResponse, OnlyDefaultApiResponse, PrimitiveResponseApiResponse, RangeCodesApiResponse, RefResponseApiResponse, SuccessAndDefaultApiResponse, TwoSuccessCodesApiResponse } from '../models/responses/responses-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `twoSuccessCodes`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class ResponsesService extends ApiBaseService {
  public twoSuccessCodes(context?: HttpContext): AbortablePromise<TwoSuccessCodesApiResponse> {
    return twoSuccessCodes(createApiClient(this.http, () => this.rootUrl), context);
  }

  public successAndDefault(context?: HttpContext): AbortablePromise<SuccessAndDefaultApiResponse> {
    return successAndDefault(createApiClient(this.http, () => this.rootUrl), context);
  }

  public onlyDefault(context?: HttpContext): AbortablePromise<OnlyDefaultApiResponse> {
    return onlyDefault(createApiClient(this.http, () => this.rootUrl), context);
  }

  public noContent(context?: HttpContext): AbortablePromise<NoContentApiResponse> {
    return noContent(createApiClient(this.http, () => this.rootUrl), context);
  }

  public emptyBody200(context?: HttpContext): AbortablePromise<EmptyBody200ApiResponse> {
    return emptyBody200(createApiClient(this.http, () => this.rootUrl), context);
  }

  public rangeCodes(context?: HttpContext): AbortablePromise<RangeCodesApiResponse> {
    return rangeCodes(createApiClient(this.http, () => this.rootUrl), context);
  }

  public mixedExactAndRange(context?: HttpContext): AbortablePromise<MixedExactAndRangeApiResponse> {
    return mixedExactAndRange(createApiClient(this.http, () => this.rootUrl), context);
  }

  public errorCodes(context?: HttpContext): AbortablePromise<ErrorCodesApiResponse> {
    return errorCodes(createApiClient(this.http, () => this.rootUrl), context);
  }

  public multiContentResponse(context?: HttpContext): AbortablePromise<MultiContentResponseApiResponse> {
    return multiContentResponse(createApiClient(this.http, () => this.rootUrl), context);
  }

  public primitiveResponse(context?: HttpContext): AbortablePromise<PrimitiveResponseApiResponse> {
    return primitiveResponse(createApiClient(this.http, () => this.rootUrl), context);
  }

  public arrayResponse(context?: HttpContext): AbortablePromise<ArrayResponseApiResponse> {
    return arrayResponse(createApiClient(this.http, () => this.rootUrl), context);
  }

  public refResponse(context?: HttpContext): AbortablePromise<RefResponseApiResponse> {
    return refResponse(createApiClient(this.http, () => this.rootUrl), context);
  }
}
