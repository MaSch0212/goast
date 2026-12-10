import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { waitForResponse } from '../utils/angular-service.utils';
import { ApiBaseService } from '../utils/api-base-service';
import { RequestBuilder } from '../utils/request-builder';

import type { ProblemDetail } from '../models/problem-detail';
import type { GetReportApiResponse, RecordProblemApiResponse } from '../models/responses/reports-responses.model';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * Parameters for operation getReport
 */
type GetReportParams = {
    id: string;
  };

/**
 * Parameters for operation recordProblem
 */
type RecordProblemParams = {
    body: ProblemDetail;
  };

@Injectable()
export class ReportsService extends ApiBaseService {
  private static readonly GET_REPORT_PATH = '/reports/{id}';
  private static readonly RECORD_PROBLEM_PATH = '/problems';

  public getReport(params: GetReportParams, context?: HttpContext): AbortablePromise<GetReportApiResponse> {
    const rb = new RequestBuilder(this.rootUrl, ReportsService.GET_REPORT_PATH, 'get');
    rb.path('id', params.id, {});

    return waitForResponse<GetReportApiResponse>(
      this.http.request(rb.build({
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

  public recordProblem(params: RecordProblemParams, context?: HttpContext): AbortablePromise<RecordProblemApiResponse> {
    const rb = new RequestBuilder(this.rootUrl, ReportsService.RECORD_PROBLEM_PATH, 'post');
    rb.body(params.body, 'application/json');

    return waitForResponse<RecordProblemApiResponse>(
      this.http.request(rb.build({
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
}
