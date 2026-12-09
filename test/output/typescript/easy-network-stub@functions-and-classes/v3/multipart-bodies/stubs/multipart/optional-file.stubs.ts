import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const OPTIONAL_FILE_ROUTE = 'optional-file' as const;

const optionalFileResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isOptionalFileRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === OPTIONAL_FILE_ROUTE;
}

export function stubOptionalFile(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      file?: Blob;
    },
    typeof OPTIONAL_FILE_ROUTE,
    typeof optionalFileResponder
  >): StubHandle {
  return stub.stub2<{
    file?: Blob;
  }>()(
    'POST',
    OPTIONAL_FILE_ROUTE,
    async (request) => {
      throw await response(optionalFileResponder, request);
    }
  );
}

export function optionalFileRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof OPTIONAL_FILE_ROUTE, {
      file?: Blob;
    }>)[] {
  return stub.requests.filter(isOptionalFileRequest).map((x) => x.request as StubRequestInfo<typeof OPTIONAL_FILE_ROUTE, {
      file?: Blob;
    }>);
}

export function clearOptionalFileRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isOptionalFileRequest);
}
