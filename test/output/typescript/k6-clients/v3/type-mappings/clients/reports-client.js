// @ts-check

import { RequestBuilder } from '../utils/request-builder';

/**
 * @import { Params } from 'k6/http';

 * @import { ProblemDetail } from '../models/problem-detail';
 * @import { GetReportApiResponse, RecordProblemApiResponse } from '../models/responses/reports-responses';
 */

/**
 * Parameters for operation getReport
 *
 * @typedef GetReportParams
 * @property {string} id
 */

/**
 * Parameters for operation recordProblem
 *
 * @typedef RecordProblemParams
 * @property {ProblemDetail} body
 */

const GET_REPORT_PATH = '/reports/{id}';
const RECORD_PROBLEM_PATH = '/problems';

/**
 * @property {string} rootUrl The root URL for this client.
 */
export class ReportsClient {
  /**
   * Creates a new instance of the client.
   *
   * @param {string} rootUrl The root URL for this client.
   * @param {() => Params} [defaultK6ParamsFactory] A factory function that returns the default K6 parameters.
   */
  constructor(rootUrl, defaultK6ParamsFactory) {
    this.rootUrl = rootUrl;
    this._defaultK6ParamsFactory = defaultK6ParamsFactory;
  }

  /**
   * @param {GetReportParams} params
   * @param {Params} [k6Params]
   * @returns {Promise<GetReportApiResponse>}
   */
  async getReport(params, k6Params) {
    const rb = new RequestBuilder(this.rootUrl, GET_REPORT_PATH, 'get');
    rb.path('id', params.id, {});

    return /** @type {GetReportApiResponse} */ (
      await rb.buildAsync({
        accept: 'application/json',
        params: this.getK6Params(k6Params),
      })
    );
  }

  /**
   * @param {RecordProblemParams} params
   * @param {Params} [k6Params]
   * @returns {Promise<RecordProblemApiResponse>}
   */
  async recordProblem(params, k6Params) {
    const rb = new RequestBuilder(this.rootUrl, RECORD_PROBLEM_PATH, 'post');
    rb.body(params.body, 'application/json');

    return /** @type {RecordProblemApiResponse} */ (
      await rb.buildAsync({
        accept: 'application/json',
        params: this.getK6Params(k6Params),
      })
    );
  }

  /**
   * @private
   * @param {Params} [k6Params]
   */
  getK6Params(k6Params) {
    return Object.assign({}, this._defaultK6ParamsFactory ? this._defaultK6ParamsFactory() : {}, k6Params);
  }
}
