import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { deleteItemsId } from '../operations/naming/delete-items-id';
import { getABCDE } from '../operations/naming/get-a-b-c-d-e';
import { getItemsIdSubItemsSubId } from '../operations/naming/get-items-id-sub-items-sub-id';
import { getItemsId } from '../operations/naming/get-items-id';
import { getItems } from '../operations/naming/get-items';
import { getWithSummary } from '../operations/naming/get-with-summary';
import { get } from '../operations/naming/get';
import { headItems } from '../operations/naming/head-items';
import { optionsItems } from '../operations/naming/options-items';
import { patchItemsId } from '../operations/naming/patch-items-id';
import { postItems } from '../operations/naming/post-items';
import { putItemsId } from '../operations/naming/put-items-id';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { DeleteItemsIdApiResponse, GetAbcdeApiResponse, GetApiResponse, GetItemsApiResponse, GetItemsIdApiResponse, GetItemsIdSubItemsSubIdApiResponse, GetWithSummaryApiResponse, HeadItemsApiResponse, OptionsItemsApiResponse, PatchItemsIdApiResponse, PostItemsApiResponse, PutItemsIdApiResponse } from '../models/responses/naming-responses.model';
import type { DeleteItemsIdParams } from '../operations/naming/delete-items-id';
import type { GetItemsIdSubItemsSubIdParams } from '../operations/naming/get-items-id-sub-items-sub-id';
import type { GetItemsIdParams } from '../operations/naming/get-items-id';
import type { PatchItemsIdParams } from '../operations/naming/patch-items-id';
import type { PutItemsIdParams } from '../operations/naming/put-items-id';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `getItems`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class NamingService extends ApiBaseService {
  public getItems(context?: HttpContext): AbortablePromise<GetItemsApiResponse> {
    return getItems(createApiClient(this.http, () => this.rootUrl), context);
  }

  public postItems(context?: HttpContext): AbortablePromise<PostItemsApiResponse> {
    return postItems(createApiClient(this.http, () => this.rootUrl), context);
  }

  public optionsItems(context?: HttpContext): AbortablePromise<OptionsItemsApiResponse> {
    return optionsItems(createApiClient(this.http, () => this.rootUrl), context);
  }

  public headItems(context?: HttpContext): AbortablePromise<HeadItemsApiResponse> {
    return headItems(createApiClient(this.http, () => this.rootUrl), context);
  }

  public getItemsId(params: GetItemsIdParams, context?: HttpContext): AbortablePromise<GetItemsIdApiResponse> {
    return getItemsId(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public putItemsId(params: PutItemsIdParams, context?: HttpContext): AbortablePromise<PutItemsIdApiResponse> {
    return putItemsId(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public deleteItemsId(params: DeleteItemsIdParams, context?: HttpContext): AbortablePromise<DeleteItemsIdApiResponse> {
    return deleteItemsId(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public patchItemsId(params: PatchItemsIdParams, context?: HttpContext): AbortablePromise<PatchItemsIdApiResponse> {
    return patchItemsId(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public getItemsIdSubItemsSubId(params: GetItemsIdSubItemsSubIdParams, context?: HttpContext): AbortablePromise<GetItemsIdSubItemsSubIdApiResponse> {
    return getItemsIdSubItemsSubId(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public get(context?: HttpContext): AbortablePromise<GetApiResponse> {
    return get(createApiClient(this.http, () => this.rootUrl), context);
  }

  public getABCDE(context?: HttpContext): AbortablePromise<GetAbcdeApiResponse> {
    return getABCDE(createApiClient(this.http, () => this.rootUrl), context);
  }

  public getWithSummary(context?: HttpContext): AbortablePromise<GetWithSummaryApiResponse> {
    return getWithSummary(createApiClient(this.http, () => this.rootUrl), context);
  }
}
