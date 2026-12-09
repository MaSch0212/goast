import { EasyNetworkStub } from 'easy-network-stub';

import { MultipartStubs } from './stubs/multipart.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { MultipartStubs } from './stubs/multipart.stubs';
export { clearFileAndFieldsRequests, fileAndFieldsRequests, stubFileAndFields } from './stubs/multipart/file-and-fields.stubs';
export { clearMultipleFilesRequests, multipleFilesRequests, stubMultipleFiles } from './stubs/multipart/multiple-files.stubs';
export { clearNestedObjectPartRequests, nestedObjectPartRequests, stubNestedObjectPart } from './stubs/multipart/nested-object-part.stubs';
export { clearOptionalFileRequests, optionalFileRequests, stubOptionalFile } from './stubs/multipart/optional-file.stubs';
export { clearRefPartRequests, refPartRequests, stubRefPart } from './stubs/multipart/ref-part.stubs';
export { clearSingleFileRequests, singleFileRequests, stubSingleFile } from './stubs/multipart/single-file.stubs';
export { clearWithEncodingRequests, stubWithEncoding, withEncodingRequests } from './stubs/multipart/with-encoding.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, MultipartStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _multipart?: EasyNetworkStubGroup<MultipartStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get multipart(): EasyNetworkStubGroup<MultipartStubs, this> {
    return this._multipart ??= createEasyNetworkStubGroup(this, this._stubWrapper, MultipartStubs);
  }

  public resetStubs(): this {
    this._multipart?.reset();
    return this;
  }
}
