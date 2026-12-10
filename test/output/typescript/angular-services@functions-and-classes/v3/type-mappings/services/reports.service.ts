import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { getReport } from '../operations/reports/get-report';
import { recordProblem } from '../operations/reports/record-problem';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { GetReportApiResponse, RecordProblemApiResponse } from '../models/responses/reports-responses.model';
import type { GetReportParams } from '../operations/reports/get-report';
import type { RecordProblemParams } from '../operations/reports/record-problem';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `getReport`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class ReportsService extends ApiBaseService {
  public getReport(params: GetReportParams, context?: HttpContext): AbortablePromise<GetReportApiResponse> {
    return getReport(createApiClient(this.http, () => this.rootUrl), params, context);
  }

  public recordProblem(params: RecordProblemParams, context?: HttpContext): AbortablePromise<RecordProblemApiResponse> {
    return recordProblem(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
