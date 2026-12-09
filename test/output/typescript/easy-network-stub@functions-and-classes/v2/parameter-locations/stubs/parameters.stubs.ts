import { bodyParamRequests, clearBodyParamRequests, stubBodyParam } from './parameters/body-param.stubs';
import { clearFileUploadRequests, fileUploadRequests, stubFileUpload } from './parameters/file-upload.stubs';
import { clearFormDataParamsRequests, formDataParamsRequests, stubFormDataParams } from './parameters/form-data-params.stubs';
import { clearQueryParamsRequests, queryParamsRequests, stubQueryParams } from './parameters/query-params.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubBodyParam`) with an `EasyNetworkStubWrapper`.
 */
export class ParametersStubs extends EasyNetworkStubBase {
  public get bodyParamRequests(): ReturnType<typeof bodyParamRequests> {
    return bodyParamRequests(this.stubWrapper);
  }
  public get formDataParamsRequests(): ReturnType<typeof formDataParamsRequests> {
    return formDataParamsRequests(this.stubWrapper);
  }
  public get fileUploadRequests(): ReturnType<typeof fileUploadRequests> {
    return fileUploadRequests(this.stubWrapper);
  }
  public get queryParamsRequests(): ReturnType<typeof queryParamsRequests> {
    return queryParamsRequests(this.stubWrapper);
  }

  public stubBodyParam(response: Parameters<typeof stubBodyParam>[1]): this {
    stubBodyParam(this.stubWrapper, response);
    return this;
  }

  public stubFormDataParams(response: Parameters<typeof stubFormDataParams>[1]): this {
    stubFormDataParams(this.stubWrapper, response);
    return this;
  }

  public stubFileUpload(response: Parameters<typeof stubFileUpload>[1]): this {
    stubFileUpload(this.stubWrapper, response);
    return this;
  }

  public stubQueryParams(response: Parameters<typeof stubQueryParams>[1]): this {
    stubQueryParams(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearBodyParamRequests(this.stubWrapper);
    clearFormDataParamsRequests(this.stubWrapper);
    clearFileUploadRequests(this.stubWrapper);
    clearQueryParamsRequests(this.stubWrapper);
    super.reset();
  }
}
