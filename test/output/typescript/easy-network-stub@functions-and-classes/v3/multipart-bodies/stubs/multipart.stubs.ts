import { clearFileAndFieldsRequests, fileAndFieldsRequests, stubFileAndFields } from './multipart/file-and-fields.stubs';
import { clearMultipleFilesRequests, multipleFilesRequests, stubMultipleFiles } from './multipart/multiple-files.stubs';
import { clearNestedObjectPartRequests, nestedObjectPartRequests, stubNestedObjectPart } from './multipart/nested-object-part.stubs';
import { clearOptionalFileRequests, optionalFileRequests, stubOptionalFile } from './multipart/optional-file.stubs';
import { clearRefPartRequests, refPartRequests, stubRefPart } from './multipart/ref-part.stubs';
import { clearSingleFileRequests, singleFileRequests, stubSingleFile } from './multipart/single-file.stubs';
import { clearWithEncodingRequests, stubWithEncoding, withEncodingRequests } from './multipart/with-encoding.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubSingleFile`) with an `EasyNetworkStubWrapper`.
 */
export class MultipartStubs extends EasyNetworkStubBase {
  public get singleFileRequests(): ReturnType<typeof singleFileRequests> {
    return singleFileRequests(this.stubWrapper);
  }
  public get multipleFilesRequests(): ReturnType<typeof multipleFilesRequests> {
    return multipleFilesRequests(this.stubWrapper);
  }
  public get fileAndFieldsRequests(): ReturnType<typeof fileAndFieldsRequests> {
    return fileAndFieldsRequests(this.stubWrapper);
  }
  public get nestedObjectPartRequests(): ReturnType<typeof nestedObjectPartRequests> {
    return nestedObjectPartRequests(this.stubWrapper);
  }
  public get refPartRequests(): ReturnType<typeof refPartRequests> {
    return refPartRequests(this.stubWrapper);
  }
  public get withEncodingRequests(): ReturnType<typeof withEncodingRequests> {
    return withEncodingRequests(this.stubWrapper);
  }
  public get optionalFileRequests(): ReturnType<typeof optionalFileRequests> {
    return optionalFileRequests(this.stubWrapper);
  }

  public stubSingleFile(response: Parameters<typeof stubSingleFile>[1]): this {
    stubSingleFile(this.stubWrapper, response);
    return this;
  }

  public stubMultipleFiles(response: Parameters<typeof stubMultipleFiles>[1]): this {
    stubMultipleFiles(this.stubWrapper, response);
    return this;
  }

  public stubFileAndFields(response: Parameters<typeof stubFileAndFields>[1]): this {
    stubFileAndFields(this.stubWrapper, response);
    return this;
  }

  public stubNestedObjectPart(response: Parameters<typeof stubNestedObjectPart>[1]): this {
    stubNestedObjectPart(this.stubWrapper, response);
    return this;
  }

  public stubRefPart(response: Parameters<typeof stubRefPart>[1]): this {
    stubRefPart(this.stubWrapper, response);
    return this;
  }

  public stubWithEncoding(response: Parameters<typeof stubWithEncoding>[1]): this {
    stubWithEncoding(this.stubWrapper, response);
    return this;
  }

  public stubOptionalFile(response: Parameters<typeof stubOptionalFile>[1]): this {
    stubOptionalFile(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearSingleFileRequests(this.stubWrapper);
    clearMultipleFilesRequests(this.stubWrapper);
    clearFileAndFieldsRequests(this.stubWrapper);
    clearNestedObjectPartRequests(this.stubWrapper);
    clearRefPartRequests(this.stubWrapper);
    clearWithEncodingRequests(this.stubWrapper);
    clearOptionalFileRequests(this.stubWrapper);
    super.reset();
  }
}
