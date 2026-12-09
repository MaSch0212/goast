import { EasyNetworkStub } from 'easy-network-stub';

import { BodiesStubs } from './stubs/bodies.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { BodiesStubs } from './stubs/bodies.stubs';
export { anyBodyRequests, clearAnyBodyRequests, stubAnyBody } from './stubs/bodies/any-body.stubs';
export { arrayJsonBodyRequests, clearArrayJsonBodyRequests, stubArrayJsonBody } from './stubs/bodies/array-json-body.stubs';
export { binaryBodyRequests, clearBinaryBodyRequests, stubBinaryBody } from './stubs/bodies/binary-body.stubs';
export { clearDescribedBodyRequests, describedBodyRequests, stubDescribedBody } from './stubs/bodies/described-body.stubs';
export { clearFormBodyRequests, formBodyRequests, stubFormBody } from './stubs/bodies/form-body.stubs';
export { clearInlineJsonBodyRequests, inlineJsonBodyRequests, stubInlineJsonBody } from './stubs/bodies/inline-json-body.stubs';
export { clearJsonBodyRequests, jsonBodyRequests, stubJsonBody } from './stubs/bodies/json-body.stubs';
export { clearMultiContentBodyRequests, multiContentBodyRequests, stubMultiContentBody } from './stubs/bodies/multi-content-body.stubs';
export { clearOptionalJsonBodyRequests, optionalJsonBodyRequests, stubOptionalJsonBody } from './stubs/bodies/optional-json-body.stubs';
export { clearPrimitiveJsonBodyRequests, primitiveJsonBodyRequests, stubPrimitiveJsonBody } from './stubs/bodies/primitive-json-body.stubs';
export { clearRefBodyRequests, refBodyRequests, stubRefBody } from './stubs/bodies/ref-body.stubs';
export { clearTextBodyRequests, stubTextBody, textBodyRequests } from './stubs/bodies/text-body.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, BodiesStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _bodies?: EasyNetworkStubGroup<BodiesStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get bodies(): EasyNetworkStubGroup<BodiesStubs, this> {
    return this._bodies ??= createEasyNetworkStubGroup(this, this._stubWrapper, BodiesStubs);
  }

  public resetStubs(): this {
    this._bodies?.reset();
    return this;
  }
}
