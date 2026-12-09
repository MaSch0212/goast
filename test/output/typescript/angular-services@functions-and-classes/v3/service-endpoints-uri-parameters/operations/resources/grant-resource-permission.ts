import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Permission } from '../../models/permission';
import type { Resource } from '../../models/resource';
import type { GrantResourcePermissionApiResponse } from '../../models/responses/resources-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation grantResourcePermission
 */
export type GrantResourcePermissionParams = {
    resourceType: string;
    resourceId: string;
    permission: Permission;
    notify?: boolean;
    body: Resource;
  };

export function grantResourcePermission(
  client: ApiClient,
  params: GrantResourcePermissionParams,
  context?: HttpContext
): AbortablePromise<GrantResourcePermissionApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/resources/{resourceType}/{resourceId}/{permission}', 'put');
  rb.path('resourceType', params.resourceType, {});
  rb.path('resourceId', params.resourceId, {});
  rb.path('permission', params.permission, {});
  rb.query('notify', params.notify, {});
  rb.body(params.body, 'application/json');

  return waitForResponse<GrantResourcePermissionApiResponse>(
    client.http.request(rb.build({
      responseType: 'text',
      accept: '*/*',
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
