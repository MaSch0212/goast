import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { ProblemDetail } from '../../models/problem-detail';
import type { RecordProblemApiResponse } from '../../models/responses/reports-responses.model';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation recordProblem
 */
export type RecordProblemParams = {
    body: ProblemDetail;
  };

export function recordProblem(
  client: ApiClient,
  params: RecordProblemParams,
  context?: HttpContext
): AbortablePromise<RecordProblemApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/problems', 'post');
  rb.body(params.body, 'application/json');

  return waitForResponse<RecordProblemApiResponse>(
    client.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context,
    })),
    {
      errorResponseTypes: {
        400: 'json',
        401: 'text',
        403: 'text',
        500: 'text',
      }
    }
  )
}
