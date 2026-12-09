import { clearDeprecatedHeaderRequests, deprecatedHeaderRequests, stubDeprecatedHeader } from './headers/deprecated-header.stubs';
import { clearHeadersAndBodyRequests, headersAndBodyRequests, stubHeadersAndBody } from './headers/headers-and-body.stubs';
import { clearHeadersOnNoContentRequests, headersOnNoContentRequests, stubHeadersOnNoContent } from './headers/headers-on-no-content.stubs';
import { clearMultipleHeadersRequests, multipleHeadersRequests, stubMultipleHeaders } from './headers/multiple-headers.stubs';
import { clearRefHeaderRequests, refHeaderRequests, stubRefHeader } from './headers/ref-header.stubs';
import { clearRequiredHeaderRequests, requiredHeaderRequests, stubRequiredHeader } from './headers/required-header.stubs';
import { clearSingleHeaderRequests, singleHeaderRequests, stubSingleHeader } from './headers/single-header.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubSingleHeader`) with an `EasyNetworkStubWrapper`.
 */
export class HeadersStubs extends EasyNetworkStubBase {
  public get singleHeaderRequests(): ReturnType<typeof singleHeaderRequests> {
    return singleHeaderRequests(this.stubWrapper);
  }
  public get multipleHeadersRequests(): ReturnType<typeof multipleHeadersRequests> {
    return multipleHeadersRequests(this.stubWrapper);
  }
  public get requiredHeaderRequests(): ReturnType<typeof requiredHeaderRequests> {
    return requiredHeaderRequests(this.stubWrapper);
  }
  public get deprecatedHeaderRequests(): ReturnType<typeof deprecatedHeaderRequests> {
    return deprecatedHeaderRequests(this.stubWrapper);
  }
  public get refHeaderRequests(): ReturnType<typeof refHeaderRequests> {
    return refHeaderRequests(this.stubWrapper);
  }
  public get headersOnNoContentRequests(): ReturnType<typeof headersOnNoContentRequests> {
    return headersOnNoContentRequests(this.stubWrapper);
  }
  public get headersAndBodyRequests(): ReturnType<typeof headersAndBodyRequests> {
    return headersAndBodyRequests(this.stubWrapper);
  }

  public stubSingleHeader(response: Parameters<typeof stubSingleHeader>[1]): this {
    stubSingleHeader(this.stubWrapper, response);
    return this;
  }

  public stubMultipleHeaders(response: Parameters<typeof stubMultipleHeaders>[1]): this {
    stubMultipleHeaders(this.stubWrapper, response);
    return this;
  }

  public stubRequiredHeader(response: Parameters<typeof stubRequiredHeader>[1]): this {
    stubRequiredHeader(this.stubWrapper, response);
    return this;
  }

  public stubDeprecatedHeader(response: Parameters<typeof stubDeprecatedHeader>[1]): this {
    stubDeprecatedHeader(this.stubWrapper, response);
    return this;
  }

  public stubRefHeader(response: Parameters<typeof stubRefHeader>[1]): this {
    stubRefHeader(this.stubWrapper, response);
    return this;
  }

  public stubHeadersOnNoContent(response: Parameters<typeof stubHeadersOnNoContent>[1]): this {
    stubHeadersOnNoContent(this.stubWrapper, response);
    return this;
  }

  public stubHeadersAndBody(response: Parameters<typeof stubHeadersAndBody>[1]): this {
    stubHeadersAndBody(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearSingleHeaderRequests(this.stubWrapper);
    clearMultipleHeadersRequests(this.stubWrapper);
    clearRequiredHeaderRequests(this.stubWrapper);
    clearDeprecatedHeaderRequests(this.stubWrapper);
    clearRefHeaderRequests(this.stubWrapper);
    clearHeadersOnNoContentRequests(this.stubWrapper);
    clearHeadersAndBodyRequests(this.stubWrapper);
    super.reset();
  }
}
