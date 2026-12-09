import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { uploadBlob } from '../operations/blobs/upload-blob';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { UploadBlobApiResponse } from '../models/responses/blobs-responses.model';
import type { UploadBlobParams } from '../operations/blobs/upload-blob';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `uploadBlob`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class BlobsService extends ApiBaseService {
  public uploadBlob(params: UploadBlobParams, context?: HttpContext): AbortablePromise<UploadBlobApiResponse> {
    return uploadBlob(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
