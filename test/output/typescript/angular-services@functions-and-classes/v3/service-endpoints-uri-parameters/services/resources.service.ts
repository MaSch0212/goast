import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { checkResourcePermission } from '../operations/resources/check-resource-permission';
import { getPermittedResources } from '../operations/resources/get-permitted-resources';
import { grantResourcePermission } from '../operations/resources/grant-resource-permission';
import { listResources } from '../operations/resources/list-resources';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { CheckResourcePermissionApiResponse, GetPermittedResourcesApiResponse, GrantResourcePermissionApiResponse, ListResourcesApiResponse } from '../models/responses/resources-responses.model';
import type { CheckResourcePermissionParams } from '../operations/resources/check-resource-permission';
import type { GetPermittedResourcesParams } from '../operations/resources/get-permitted-resources';
import type { GrantResourcePermissionParams } from '../operations/resources/grant-resource-permission';
import type { ListResourcesParams } from '../operations/resources/list-resources';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `listResources`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class ResourcesService extends ApiBaseService {
  public listResources(params: ListResourcesParams, context?: HttpContext): AbortablePromise<ListResourcesApiResponse> {
    return listResources(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public getPermittedResources(params: GetPermittedResourcesParams, context?: HttpContext): AbortablePromise<GetPermittedResourcesApiResponse> {
    return getPermittedResources(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public checkResourcePermission(params: CheckResourcePermissionParams, context?: HttpContext): AbortablePromise<CheckResourcePermissionApiResponse> {
    return checkResourcePermission(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public grantResourcePermission(params: GrantResourcePermissionParams, context?: HttpContext): AbortablePromise<GrantResourcePermissionApiResponse> {
    return grantResourcePermission(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
