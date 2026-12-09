import { arrayResponseRequests, clearArrayResponseRequests, stubArrayResponse } from './responses/array-response.stubs';
import { clearEmptyBody200Requests, emptyBody200Requests, stubEmptyBody200 } from './responses/empty-body-200.stubs';
import { clearErrorCodesRequests, errorCodesRequests, stubErrorCodes } from './responses/error-codes.stubs';
import { clearMixedExactAndRangeRequests, mixedExactAndRangeRequests, stubMixedExactAndRange } from './responses/mixed-exact-and-range.stubs';
import { clearMultiContentResponseRequests, multiContentResponseRequests, stubMultiContentResponse } from './responses/multi-content-response.stubs';
import { clearNoContentRequests, noContentRequests, stubNoContent } from './responses/no-content.stubs';
import { clearOnlyDefaultRequests, onlyDefaultRequests, stubOnlyDefault } from './responses/only-default.stubs';
import { clearPrimitiveResponseRequests, primitiveResponseRequests, stubPrimitiveResponse } from './responses/primitive-response.stubs';
import { clearRangeCodesRequests, rangeCodesRequests, stubRangeCodes } from './responses/range-codes.stubs';
import { clearRefResponseRequests, refResponseRequests, stubRefResponse } from './responses/ref-response.stubs';
import { clearSuccessAndDefaultRequests, stubSuccessAndDefault, successAndDefaultRequests } from './responses/success-and-default.stubs';
import { clearTwoSuccessCodesRequests, stubTwoSuccessCodes, twoSuccessCodesRequests } from './responses/two-success-codes.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubTwoSuccessCodes`) with an `EasyNetworkStubWrapper`.
 */
export class ResponsesStubs extends EasyNetworkStubBase {
  public get twoSuccessCodesRequests(): ReturnType<typeof twoSuccessCodesRequests> {
    return twoSuccessCodesRequests(this.stubWrapper);
  }
  public get successAndDefaultRequests(): ReturnType<typeof successAndDefaultRequests> {
    return successAndDefaultRequests(this.stubWrapper);
  }
  public get onlyDefaultRequests(): ReturnType<typeof onlyDefaultRequests> {
    return onlyDefaultRequests(this.stubWrapper);
  }
  public get noContentRequests(): ReturnType<typeof noContentRequests> {
    return noContentRequests(this.stubWrapper);
  }
  public get emptyBody200Requests(): ReturnType<typeof emptyBody200Requests> {
    return emptyBody200Requests(this.stubWrapper);
  }
  public get rangeCodesRequests(): ReturnType<typeof rangeCodesRequests> {
    return rangeCodesRequests(this.stubWrapper);
  }
  public get mixedExactAndRangeRequests(): ReturnType<typeof mixedExactAndRangeRequests> {
    return mixedExactAndRangeRequests(this.stubWrapper);
  }
  public get errorCodesRequests(): ReturnType<typeof errorCodesRequests> {
    return errorCodesRequests(this.stubWrapper);
  }
  public get multiContentResponseRequests(): ReturnType<typeof multiContentResponseRequests> {
    return multiContentResponseRequests(this.stubWrapper);
  }
  public get primitiveResponseRequests(): ReturnType<typeof primitiveResponseRequests> {
    return primitiveResponseRequests(this.stubWrapper);
  }
  public get arrayResponseRequests(): ReturnType<typeof arrayResponseRequests> {
    return arrayResponseRequests(this.stubWrapper);
  }
  public get refResponseRequests(): ReturnType<typeof refResponseRequests> {
    return refResponseRequests(this.stubWrapper);
  }

  public stubTwoSuccessCodes(response: Parameters<typeof stubTwoSuccessCodes>[1]): this {
    stubTwoSuccessCodes(this.stubWrapper, response);
    return this;
  }

  public stubSuccessAndDefault(response: Parameters<typeof stubSuccessAndDefault>[1]): this {
    stubSuccessAndDefault(this.stubWrapper, response);
    return this;
  }

  public stubOnlyDefault(response: Parameters<typeof stubOnlyDefault>[1]): this {
    stubOnlyDefault(this.stubWrapper, response);
    return this;
  }

  public stubNoContent(response: Parameters<typeof stubNoContent>[1]): this {
    stubNoContent(this.stubWrapper, response);
    return this;
  }

  public stubEmptyBody200(response: Parameters<typeof stubEmptyBody200>[1]): this {
    stubEmptyBody200(this.stubWrapper, response);
    return this;
  }

  public stubRangeCodes(response: Parameters<typeof stubRangeCodes>[1]): this {
    stubRangeCodes(this.stubWrapper, response);
    return this;
  }

  public stubMixedExactAndRange(response: Parameters<typeof stubMixedExactAndRange>[1]): this {
    stubMixedExactAndRange(this.stubWrapper, response);
    return this;
  }

  public stubErrorCodes(response: Parameters<typeof stubErrorCodes>[1]): this {
    stubErrorCodes(this.stubWrapper, response);
    return this;
  }

  public stubMultiContentResponse(response: Parameters<typeof stubMultiContentResponse>[1]): this {
    stubMultiContentResponse(this.stubWrapper, response);
    return this;
  }

  public stubPrimitiveResponse(response: Parameters<typeof stubPrimitiveResponse>[1]): this {
    stubPrimitiveResponse(this.stubWrapper, response);
    return this;
  }

  public stubArrayResponse(response: Parameters<typeof stubArrayResponse>[1]): this {
    stubArrayResponse(this.stubWrapper, response);
    return this;
  }

  public stubRefResponse(response: Parameters<typeof stubRefResponse>[1]): this {
    stubRefResponse(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearTwoSuccessCodesRequests(this.stubWrapper);
    clearSuccessAndDefaultRequests(this.stubWrapper);
    clearOnlyDefaultRequests(this.stubWrapper);
    clearNoContentRequests(this.stubWrapper);
    clearEmptyBody200Requests(this.stubWrapper);
    clearRangeCodesRequests(this.stubWrapper);
    clearMixedExactAndRangeRequests(this.stubWrapper);
    clearErrorCodesRequests(this.stubWrapper);
    clearMultiContentResponseRequests(this.stubWrapper);
    clearPrimitiveResponseRequests(this.stubWrapper);
    clearArrayResponseRequests(this.stubWrapper);
    clearRefResponseRequests(this.stubWrapper);
    super.reset();
  }
}
