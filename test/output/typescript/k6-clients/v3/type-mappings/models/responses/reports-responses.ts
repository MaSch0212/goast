import { JSONValue } from 'k6';
import { Response } from 'k6/http';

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
    | ((Omit<Response, 'json'>) & ({
          status: 200;
          json(): Report;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 401;
          json(): never;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 403;
          json(): never;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 404;
          json(): ProblemDetail;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 500;
          json(): never;
          json(selector: string): JSONValue;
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
    | ((Omit<Response, 'json'>) & ({
          status: 201;
          json(): ProblemDetail;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 400;
          json(): ProblemDetail;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 401;
          json(): never;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 403;
          json(): never;
          json(selector: string): JSONValue;
        }))
    | ((Omit<Response, 'json'>) & ({
          status: 500;
          json(): never;
          json(selector: string): JSONValue;
        }))) & ({
      status: TStatus;
    });

