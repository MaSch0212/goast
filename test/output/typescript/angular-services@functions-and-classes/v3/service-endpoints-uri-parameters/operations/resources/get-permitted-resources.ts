import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Permission } from '../../models/permission';
import type { GetPermittedResourcesApiResponse } from '../../models/responses/resources-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getPermittedResources
 */
export type GetPermittedResourcesParams = {
    resourceType: string;
    permission?: Permission;
    limit?: number;
  };

export function getPermittedResources(
  client: ApiClient,
  params: GetPermittedResourcesParams,
  context?: HttpContext
): AbortablePromise<GetPermittedResourcesApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/resources/{resourceType}', 'get');
  rb.path('resourceType', params.resourceType, {});
  rb.query('permission', params.permission, {});
  rb.query('limit', params.limit, {});

  return waitForResponse<GetPermittedResourcesApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        401: 'text',
        403: 'text',
        500: 'text',
      }
    }
  )
}
