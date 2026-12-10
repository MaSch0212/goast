import { HttpErrorResponse, HttpResponse } from '@angular/common/http';

import type { ProblemDetail } from '../problem-detail';
import type { Report } from '../report';

type GetReportStatusCodes =
  | (200)
  | (401)
  | (403)
  | (404)
  | (500);
/**
 * Response model for operation getReport
 */
export type GetReportApiResponse<TStatus extends GetReportStatusCodes = GetReportStatusCodes> = (
    | ((HttpResponse<Report>) & ({
          status: 200;
          ok: true;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (unknown) | (null);
          status: 401;
          ok: false;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (unknown) | (null);
          status: 403;
          ok: false;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (ProblemDetail) | (null);
          status: 404;
          ok: false;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (unknown) | (null);
          status: 500;
          ok: false;
        }))) & ({
      status: TStatus;
    });

type RecordProblemStatusCodes =
  | (201)
  | (400)
  | (401)
  | (403)
  | (500);
/**
 * Response model for operation recordProblem
 */
export type RecordProblemApiResponse<TStatus extends RecordProblemStatusCodes = RecordProblemStatusCodes> = (
    | ((HttpResponse<ProblemDetail>) & ({
          status: 201;
          ok: true;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (ProblemDetail) | (null);
          status: 400;
          ok: false;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (unknown) | (null);
          status: 401;
          ok: false;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (unknown) | (null);
          status: 403;
          ok: false;
        }))
    | ((Omit<HttpErrorResponse, 'error'>) & ({
          error: (unknown) | (null);
          status: 500;
          ok: false;
        }))) & ({
      status: TStatus;
    });

