import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { fileAndFields } from '../operations/multipart/file-and-fields';
import { multipleFiles } from '../operations/multipart/multiple-files';
import { nestedObjectPart } from '../operations/multipart/nested-object-part';
import { optionalFile } from '../operations/multipart/optional-file';
import { refPart } from '../operations/multipart/ref-part';
import { singleFile } from '../operations/multipart/single-file';
import { withEncoding } from '../operations/multipart/with-encoding';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { FileAndFieldsApiResponse, MultipleFilesApiResponse, NestedObjectPartApiResponse, OptionalFileApiResponse, RefPartApiResponse, SingleFileApiResponse, WithEncodingApiResponse } from '../models/responses/multipart-responses.model';
import type { FileAndFieldsParams } from '../operations/multipart/file-and-fields';
import type { MultipleFilesParams } from '../operations/multipart/multiple-files';
import type { NestedObjectPartParams } from '../operations/multipart/nested-object-part';
import type { OptionalFileParams } from '../operations/multipart/optional-file';
import type { RefPartParams } from '../operations/multipart/ref-part';
import type { SingleFileParams } from '../operations/multipart/single-file';
import type { WithEncodingParams } from '../operations/multipart/with-encoding';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `singleFile`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class MultipartService extends ApiBaseService {
  public singleFile(params: SingleFileParams, context?: HttpContext): AbortablePromise<SingleFileApiResponse> {
    return singleFile(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public multipleFiles(params: MultipleFilesParams, context?: HttpContext): AbortablePromise<MultipleFilesApiResponse> {
    return multipleFiles(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public fileAndFields(params: FileAndFieldsParams, context?: HttpContext): AbortablePromise<FileAndFieldsApiResponse> {
    return fileAndFields(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public nestedObjectPart(params: NestedObjectPartParams, context?: HttpContext): AbortablePromise<NestedObjectPartApiResponse> {
    return nestedObjectPart(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public refPart(params: RefPartParams, context?: HttpContext): AbortablePromise<RefPartApiResponse> {
    return refPart(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public withEncoding(params: WithEncodingParams, context?: HttpContext): AbortablePromise<WithEncodingApiResponse> {
    return withEncoding(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public optionalFile(params: OptionalFileParams, context?: HttpContext): AbortablePromise<OptionalFileApiResponse> {
    return optionalFile(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
