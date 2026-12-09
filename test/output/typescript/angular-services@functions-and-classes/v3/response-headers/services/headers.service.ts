import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { deprecatedHeader } from '../operations/headers/deprecated-header';
import { headersAndBody } from '../operations/headers/headers-and-body';
import { headersOnNoContent } from '../operations/headers/headers-on-no-content';
import { multipleHeaders } from '../operations/headers/multiple-headers';
import { refHeader } from '../operations/headers/ref-header';
import { requiredHeader } from '../operations/headers/required-header';
import { singleHeader } from '../operations/headers/single-header';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { DeprecatedHeaderApiResponse, HeadersAndBodyApiResponse, HeadersOnNoContentApiResponse, MultipleHeadersApiResponse, RefHeaderApiResponse, RequiredHeaderApiResponse, SingleHeaderApiResponse } from '../models/responses/headers-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `singleHeader`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class HeadersService extends ApiBaseService {
  public singleHeader(context?: HttpContext): AbortablePromise<SingleHeaderApiResponse> {
    return singleHeader(createApiClient(this.http, () => this.rootUrl), context);
  }

  public multipleHeaders(context?: HttpContext): AbortablePromise<MultipleHeadersApiResponse> {
    return multipleHeaders(createApiClient(this.http, () => this.rootUrl), context);
  }

  public requiredHeader(context?: HttpContext): AbortablePromise<RequiredHeaderApiResponse> {
    return requiredHeader(createApiClient(this.http, () => this.rootUrl), context);
  }

  public deprecatedHeader(context?: HttpContext): AbortablePromise<DeprecatedHeaderApiResponse> {
    return deprecatedHeader(createApiClient(this.http, () => this.rootUrl), context);
  }

  public refHeader(context?: HttpContext): AbortablePromise<RefHeaderApiResponse> {
    return refHeader(createApiClient(this.http, () => this.rootUrl), context);
  }

  public headersOnNoContent(context?: HttpContext): AbortablePromise<HeadersOnNoContentApiResponse> {
    return headersOnNoContent(createApiClient(this.http, () => this.rootUrl), context);
  }

  public headersAndBody(context?: HttpContext): AbortablePromise<HeadersAndBodyApiResponse> {
    return headersAndBody(createApiClient(this.http, () => this.rootUrl), context);
  }
}
