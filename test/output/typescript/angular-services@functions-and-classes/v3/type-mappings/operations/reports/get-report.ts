import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { GetReportApiResponse } from '../../models/responses/reports-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation getReport
 */
export type GetReportParams = {
    id: string;
  };

export function getReport(
  client: ApiClient,
  params: GetReportParams,
  context?: HttpContext
): AbortablePromise<GetReportApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/reports/{id}', 'get');
  rb.path('id', params.id, {});

  return waitForResponse<GetReportApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        401: 'text',
        403: 'text',
        404: 'json',
        500: 'text',
      }
    }
  )
}
