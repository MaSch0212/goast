import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Permission } from '../../models/permission';
import type { CheckResourcePermissionApiResponse } from '../../models/responses/resources-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation checkResourcePermission
 */
export type CheckResourcePermissionParams = {
    resourceType: string;
    resourceId: string;
    permission: Permission;
  };

export function checkResourcePermission(
  client: ApiClient,
  params: CheckResourcePermissionParams,
  context?: HttpContext
): AbortablePromise<CheckResourcePermissionApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/resources/{resourceType}/{resourceId}/{permission}', 'get');
  rb.path('resourceType', params.resourceType, {});
  rb.path('resourceId', params.resourceId, {});
  rb.path('permission', params.permission, {});

  return waitForResponse<CheckResourcePermissionApiResponse>(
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
