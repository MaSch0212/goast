import { HttpContext } from '@angular/common/http';

import { waitForResponse } from '../../utils/angular-service.utils';
import { RequestBuilder } from '../../utils/request-builder';

import type { Priority } from '../../models/priority';
import type { ListTicketsApiResponse } from '../../models/responses/tickets-responses.model';
import type { Status } from '../../models/status';
import type { AbortablePromise } from '../../utils/angular-service.utils';
import type { ApiClient } from '../../utils/api-client';

/**
 * Parameters for operation listTickets
 */
export type ListTicketsParams = {
    statuses: (Status)[];
    priorities?: (Priority)[];
    priority?: Priority;
    ids?: (string)[];
    xStatuses?: (Status)[];
  };

export function listTickets(
  client: ApiClient,
  params: ListTicketsParams,
  context?: HttpContext
): AbortablePromise<ListTicketsApiResponse> {
  const rb = new RequestBuilder(client.rootUrl, '/tickets', 'get');
  rb.query('statuses', params.statuses, {});
  rb.query('priorities', params.priorities, {});
  rb.query('priority', params.priority, {});
  rb.query('ids', params.ids, {});
  rb.header('X-Statuses', params.xStatuses, {});

  return waitForResponse<ListTicketsApiResponse>(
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
