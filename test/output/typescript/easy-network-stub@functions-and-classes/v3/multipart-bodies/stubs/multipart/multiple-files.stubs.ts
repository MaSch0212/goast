import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const MULTIPLE_FILES_ROUTE = 'files' as const;

const multipleFilesResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isMultipleFilesRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === MULTIPLE_FILES_ROUTE;
}

export function stubMultipleFiles(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      files?: (Blob)[];
    },
    typeof MULTIPLE_FILES_ROUTE,
    typeof multipleFilesResponder
  >): StubHandle {
  return stub.stub2<{
    files?: (Blob)[];
  }>()(
    'POST',
    MULTIPLE_FILES_ROUTE,
    async (request) => {
      throw await response(multipleFilesResponder, request);
    }
  );
}

export function multipleFilesRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof MULTIPLE_FILES_ROUTE, {
      files?: (Blob)[];
    }>)[] {
  return stub.requests.filter(isMultipleFilesRequest).map((x) => x.request as StubRequestInfo<typeof MULTIPLE_FILES_ROUTE, {
      files?: (Blob)[];
    }>);
}

export function clearMultipleFilesRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isMultipleFilesRequest);
}
