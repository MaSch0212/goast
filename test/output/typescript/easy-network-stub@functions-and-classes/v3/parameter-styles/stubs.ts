import { EasyNetworkStub } from 'easy-network-stub';

import { StylesStubs } from './stubs/styles.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { StylesStubs } from './stubs/styles.stubs';
export { clearDeepObjectRequests, deepObjectRequests, stubDeepObject } from './stubs/styles/deep-object.stubs';
export { clearFormArrayNoExplodeRequests, formArrayNoExplodeRequests, stubFormArrayNoExplode } from './stubs/styles/form-array-no-explode.stubs';
export { clearFormArrayRequests, formArrayRequests, stubFormArray } from './stubs/styles/form-array.stubs';
export { clearFormObjectRequests, formObjectRequests, stubFormObject } from './stubs/styles/form-object.stubs';
export { clearLabelPathRequests, labelPathRequests, stubLabelPath } from './stubs/styles/label-path.stubs';
export { clearMatrixPathRequests, matrixPathRequests, stubMatrixPath } from './stubs/styles/matrix-path.stubs';
export { clearPipeDelimitedRequests, pipeDelimitedRequests, stubPipeDelimited } from './stubs/styles/pipe-delimited.stubs';
export { clearSimpleHeaderRequests, simpleHeaderRequests, stubSimpleHeader } from './stubs/styles/simple-header.stubs';
export { clearSimplePathRequests, simplePathRequests, stubSimplePath } from './stubs/styles/simple-path.stubs';
export { clearSpaceDelimitedRequests, spaceDelimitedRequests, stubSpaceDelimited } from './stubs/styles/space-delimited.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, StylesStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _styles?: EasyNetworkStubGroup<StylesStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get styles(): EasyNetworkStubGroup<StylesStubs, this> {
    return this._styles ??= createEasyNetworkStubGroup(this, this._stubWrapper, StylesStubs);
  }

  public resetStubs(): this {
    this._styles?.reset();
    return this;
  }
}
