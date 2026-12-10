import type { ProblemDetail } from './problem-detail';

export type Report = {
    id: string;
    problem: ProblemDetail;
    lastProblem?: ProblemDetail;
    problems?: (ProblemDetail)[];
    problemsByCode?: {
      [key: string]: ProblemDetail;
    };
  };
