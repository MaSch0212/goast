import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const SINGLE_FILE_ROUTE = 'file' as const;

const singleFileResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isSingleFileRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === SINGLE_FILE_ROUTE;
}

export function stubSingleFile(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      file: Blob;
    },
    typeof SINGLE_FILE_ROUTE,
    typeof singleFileResponder
  >): StubHandle {
  return stub.stub2<{
    file: Blob;
  }>()(
    'POST',
    SINGLE_FILE_ROUTE,
    async (request) => {
      throw await response(singleFileResponder, request);
    }
  );
}

export function singleFileRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof SINGLE_FILE_ROUTE, {
      file: Blob;
    }>)[] {
  return stub.requests.filter(isSingleFileRequest).map((x) => x.request as StubRequestInfo<typeof SINGLE_FILE_ROUTE, {
      file: Blob;
    }>);
}

export function clearSingleFileRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isSingleFileRequest);
}
