import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { BlobRef } from '../../models/blob-ref';
import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const UPLOAD_BLOB_ROUTE = 'blobs' as const;

const uploadBlobResponder = getStubResponder<{
    201: BlobRef;
    401: never;
    403: never;
    500: never;
  }>();

function isUploadBlobRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === UPLOAD_BLOB_ROUTE;
}

export function stubUploadBlob(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    Blob,
    typeof UPLOAD_BLOB_ROUTE,
    typeof uploadBlobResponder
  >): StubHandle {
  return stub.stub2<Blob>()(
    'POST',
    UPLOAD_BLOB_ROUTE,
    async (request) => {
      throw await response(uploadBlobResponder, request);
    }
  );
}

export function uploadBlobRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof UPLOAD_BLOB_ROUTE, Blob>)[] {
  return stub.requests.filter(isUploadBlobRequest).map((x) => x.request as StubRequestInfo<typeof UPLOAD_BLOB_ROUTE, Blob>);
}

export function clearUploadBlobRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isUploadBlobRequest);
}
