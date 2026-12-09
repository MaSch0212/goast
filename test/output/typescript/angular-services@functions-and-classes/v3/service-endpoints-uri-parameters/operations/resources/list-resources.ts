import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Permission } from '../../models/permission';
import type { ListResourcesApiResponse } from '../../models/responses/resources-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation listResources
 */
export type ListResourcesParams = {
    permission: Permission;
    limit?: number;
    tags?: (string)[];
    xTenant: string;
  };

export function listResources(
  client: ApiClient,
  params: ListResourcesParams,
  context?: HttpContext
): AbortablePromise<ListResourcesApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/resources', 'get');
  rb.query('permission', params.permission, {});
  rb.query('limit', params.limit, {});
  rb.query('tags', params.tags, {});
  rb.header('X-Tenant', params.xTenant, {});

  return waitForResponse<ListResourcesApiResponse>(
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
