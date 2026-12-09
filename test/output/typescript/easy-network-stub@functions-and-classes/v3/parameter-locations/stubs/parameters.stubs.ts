import { allowEmptyValueParamRequests, clearAllowEmptyValueParamRequests, stubAllowEmptyValueParam } from './parameters/allow-empty-value-param.stubs';
import { clearCookieParamsRequests, cookieParamsRequests, stubCookieParams } from './parameters/cookie-params.stubs';
import { clearDescribedParamsRequests, describedParamsRequests, stubDescribedParams } from './parameters/described-params.stubs';
import { clearHeaderParamsRequests, headerParamsRequests, stubHeaderParams } from './parameters/header-params.stubs';
import { clearMixedParamsRequests, mixedParamsRequests, stubMixedParams } from './parameters/mixed-params.stubs';
import { clearQueryParamsRequests, queryParamsRequests, stubQueryParams } from './parameters/query-params.stubs';
import { clearReservedCharParamRequests, reservedCharParamRequests, stubReservedCharParam } from './parameters/reserved-char-param.stubs';
import { clearTwoPathParamsRequests, stubTwoPathParams, twoPathParamsRequests } from './parameters/two-path-params.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubTwoPathParams`) with an `EasyNetworkStubWrapper`.
 */
export class ParametersStubs extends EasyNetworkStubBase {
  public get twoPathParamsRequests(): ReturnType<typeof twoPathParamsRequests> {
    return twoPathParamsRequests(this.stubWrapper);
  }
  public get queryParamsRequests(): ReturnType<typeof queryParamsRequests> {
    return queryParamsRequests(this.stubWrapper);
  }
  public get headerParamsRequests(): ReturnType<typeof headerParamsRequests> {
    return headerParamsRequests(this.stubWrapper);
  }
  public get cookieParamsRequests(): ReturnType<typeof cookieParamsRequests> {
    return cookieParamsRequests(this.stubWrapper);
  }
  public get mixedParamsRequests(): ReturnType<typeof mixedParamsRequests> {
    return mixedParamsRequests(this.stubWrapper);
  }
  public get describedParamsRequests(): ReturnType<typeof describedParamsRequests> {
    return describedParamsRequests(this.stubWrapper);
  }
  public get allowEmptyValueParamRequests(): ReturnType<typeof allowEmptyValueParamRequests> {
    return allowEmptyValueParamRequests(this.stubWrapper);
  }
  public get reservedCharParamRequests(): ReturnType<typeof reservedCharParamRequests> {
    return reservedCharParamRequests(this.stubWrapper);
  }

  public stubTwoPathParams(response: Parameters<typeof stubTwoPathParams>[1]): this {
    stubTwoPathParams(this.stubWrapper, response);
    return this;
  }

  public stubQueryParams(response: Parameters<typeof stubQueryParams>[1]): this {
    stubQueryParams(this.stubWrapper, response);
    return this;
  }

  public stubHeaderParams(response: Parameters<typeof stubHeaderParams>[1]): this {
    stubHeaderParams(this.stubWrapper, response);
    return this;
  }

  public stubCookieParams(response: Parameters<typeof stubCookieParams>[1]): this {
    stubCookieParams(this.stubWrapper, response);
    return this;
  }

  public stubMixedParams(response: Parameters<typeof stubMixedParams>[1]): this {
    stubMixedParams(this.stubWrapper, response);
    return this;
  }

  public stubDescribedParams(response: Parameters<typeof stubDescribedParams>[1]): this {
    stubDescribedParams(this.stubWrapper, response);
    return this;
  }

  public stubAllowEmptyValueParam(response: Parameters<typeof stubAllowEmptyValueParam>[1]): this {
    stubAllowEmptyValueParam(this.stubWrapper, response);
    return this;
  }

  public stubReservedCharParam(response: Parameters<typeof stubReservedCharParam>[1]): this {
    stubReservedCharParam(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearTwoPathParamsRequests(this.stubWrapper);
    clearQueryParamsRequests(this.stubWrapper);
    clearHeaderParamsRequests(this.stubWrapper);
    clearCookieParamsRequests(this.stubWrapper);
    clearMixedParamsRequests(this.stubWrapper);
    clearDescribedParamsRequests(this.stubWrapper);
    clearAllowEmptyValueParamRequests(this.stubWrapper);
    clearReservedCharParamRequests(this.stubWrapper);
    super.reset();
  }
}
