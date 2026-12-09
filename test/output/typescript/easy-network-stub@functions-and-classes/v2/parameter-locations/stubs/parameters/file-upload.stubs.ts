import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FILE_UPLOAD_ROUTE = 'upload' as const;

const fileUploadResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFileUploadRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === FILE_UPLOAD_ROUTE;
}

export function stubFileUpload(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    unknown,
    typeof FILE_UPLOAD_ROUTE,
    typeof fileUploadResponder
  >): StubHandle {
  return stub.stub2<unknown>()(
    'POST',
    FILE_UPLOAD_ROUTE,
    async (request) => {
      throw await response(fileUploadResponder, request);
    }
  );
}

export function fileUploadRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FILE_UPLOAD_ROUTE, unknown>)[] {
  return stub.requests.filter(isFileUploadRequest).map((x) => x.request as StubRequestInfo<typeof FILE_UPLOAD_ROUTE, unknown>);
}

export function clearFileUploadRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFileUploadRequest);
}
