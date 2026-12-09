import { clearUploadBlobRequests, stubUploadBlob, uploadBlobRequests } from './blobs/upload-blob.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubUploadBlob`) with an `EasyNetworkStubWrapper`.
 */
export class BlobsStubs extends EasyNetworkStubBase {
  public get uploadBlobRequests(): ReturnType<typeof uploadBlobRequests> {
    return uploadBlobRequests(this.stubWrapper);
  }

  public stubUploadBlob(response: Parameters<typeof stubUploadBlob>[1]): this {
    stubUploadBlob(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearUploadBlobRequests(this.stubWrapper);
    super.reset();
  }
}
