import { anyBodyRequests, clearAnyBodyRequests, stubAnyBody } from './bodies/any-body.stubs';
import { arrayJsonBodyRequests, clearArrayJsonBodyRequests, stubArrayJsonBody } from './bodies/array-json-body.stubs';
import { binaryBodyRequests, clearBinaryBodyRequests, stubBinaryBody } from './bodies/binary-body.stubs';
import { clearDescribedBodyRequests, describedBodyRequests, stubDescribedBody } from './bodies/described-body.stubs';
import { clearFormBodyRequests, formBodyRequests, stubFormBody } from './bodies/form-body.stubs';
import { clearInlineJsonBodyRequests, inlineJsonBodyRequests, stubInlineJsonBody } from './bodies/inline-json-body.stubs';
import { clearJsonBodyRequests, jsonBodyRequests, stubJsonBody } from './bodies/json-body.stubs';
import { clearMultiContentBodyRequests, multiContentBodyRequests, stubMultiContentBody } from './bodies/multi-content-body.stubs';
import { clearOptionalJsonBodyRequests, optionalJsonBodyRequests, stubOptionalJsonBody } from './bodies/optional-json-body.stubs';
import { clearPrimitiveJsonBodyRequests, primitiveJsonBodyRequests, stubPrimitiveJsonBody } from './bodies/primitive-json-body.stubs';
import { clearRefBodyRequests, refBodyRequests, stubRefBody } from './bodies/ref-body.stubs';
import { clearTextBodyRequests, stubTextBody, textBodyRequests } from './bodies/text-body.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubJsonBody`) with an `EasyNetworkStubWrapper`.
 */
export class BodiesStubs extends EasyNetworkStubBase {
  public get jsonBodyRequests(): ReturnType<typeof jsonBodyRequests> {
    return jsonBodyRequests(this.stubWrapper);
  }
  public get optionalJsonBodyRequests(): ReturnType<typeof optionalJsonBodyRequests> {
    return optionalJsonBodyRequests(this.stubWrapper);
  }
  public get inlineJsonBodyRequests(): ReturnType<typeof inlineJsonBodyRequests> {
    return inlineJsonBodyRequests(this.stubWrapper);
  }
  public get arrayJsonBodyRequests(): ReturnType<typeof arrayJsonBodyRequests> {
    return arrayJsonBodyRequests(this.stubWrapper);
  }
  public get primitiveJsonBodyRequests(): ReturnType<typeof primitiveJsonBodyRequests> {
    return primitiveJsonBodyRequests(this.stubWrapper);
  }
  public get textBodyRequests(): ReturnType<typeof textBodyRequests> {
    return textBodyRequests(this.stubWrapper);
  }
  public get binaryBodyRequests(): ReturnType<typeof binaryBodyRequests> {
    return binaryBodyRequests(this.stubWrapper);
  }
  public get anyBodyRequests(): ReturnType<typeof anyBodyRequests> {
    return anyBodyRequests(this.stubWrapper);
  }
  public get multiContentBodyRequests(): ReturnType<typeof multiContentBodyRequests> {
    return multiContentBodyRequests(this.stubWrapper);
  }
  public get formBodyRequests(): ReturnType<typeof formBodyRequests> {
    return formBodyRequests(this.stubWrapper);
  }
  public get describedBodyRequests(): ReturnType<typeof describedBodyRequests> {
    return describedBodyRequests(this.stubWrapper);
  }
  public get refBodyRequests(): ReturnType<typeof refBodyRequests> {
    return refBodyRequests(this.stubWrapper);
  }

  public stubJsonBody(response: Parameters<typeof stubJsonBody>[1]): this {
    stubJsonBody(this.stubWrapper, response);
    return this;
  }

  public stubOptionalJsonBody(response: Parameters<typeof stubOptionalJsonBody>[1]): this {
    stubOptionalJsonBody(this.stubWrapper, response);
    return this;
  }

  public stubInlineJsonBody(response: Parameters<typeof stubInlineJsonBody>[1]): this {
    stubInlineJsonBody(this.stubWrapper, response);
    return this;
  }

  public stubArrayJsonBody(response: Parameters<typeof stubArrayJsonBody>[1]): this {
    stubArrayJsonBody(this.stubWrapper, response);
    return this;
  }

  public stubPrimitiveJsonBody(response: Parameters<typeof stubPrimitiveJsonBody>[1]): this {
    stubPrimitiveJsonBody(this.stubWrapper, response);
    return this;
  }

  public stubTextBody(response: Parameters<typeof stubTextBody>[1]): this {
    stubTextBody(this.stubWrapper, response);
    return this;
  }

  public stubBinaryBody(response: Parameters<typeof stubBinaryBody>[1]): this {
    stubBinaryBody(this.stubWrapper, response);
    return this;
  }

  public stubAnyBody(response: Parameters<typeof stubAnyBody>[1]): this {
    stubAnyBody(this.stubWrapper, response);
    return this;
  }

  public stubMultiContentBody(response: Parameters<typeof stubMultiContentBody>[1]): this {
    stubMultiContentBody(this.stubWrapper, response);
    return this;
  }

  public stubFormBody(response: Parameters<typeof stubFormBody>[1]): this {
    stubFormBody(this.stubWrapper, response);
    return this;
  }

  public stubDescribedBody(response: Parameters<typeof stubDescribedBody>[1]): this {
    stubDescribedBody(this.stubWrapper, response);
    return this;
  }

  public stubRefBody(response: Parameters<typeof stubRefBody>[1]): this {
    stubRefBody(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearJsonBodyRequests(this.stubWrapper);
    clearOptionalJsonBodyRequests(this.stubWrapper);
    clearInlineJsonBodyRequests(this.stubWrapper);
    clearArrayJsonBodyRequests(this.stubWrapper);
    clearPrimitiveJsonBodyRequests(this.stubWrapper);
    clearTextBodyRequests(this.stubWrapper);
    clearBinaryBodyRequests(this.stubWrapper);
    clearAnyBodyRequests(this.stubWrapper);
    clearMultiContentBodyRequests(this.stubWrapper);
    clearFormBodyRequests(this.stubWrapper);
    clearDescribedBodyRequests(this.stubWrapper);
    clearRefBodyRequests(this.stubWrapper);
    super.reset();
  }
}
