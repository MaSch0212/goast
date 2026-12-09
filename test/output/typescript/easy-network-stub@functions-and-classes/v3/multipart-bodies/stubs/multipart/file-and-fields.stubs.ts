import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const FILE_AND_FIELDS_ROUTE = 'mixed' as const;

const fileAndFieldsResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isFileAndFieldsRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === FILE_AND_FIELDS_ROUTE;
}

export function stubFileAndFields(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    },
    typeof FILE_AND_FIELDS_ROUTE,
    typeof fileAndFieldsResponder
  >): StubHandle {
  return stub.stub2<{
    file?: Blob;
    label?: string;
    quantity?: number;
    active?: boolean;
  }>()(
    'POST',
    FILE_AND_FIELDS_ROUTE,
    async (request) => {
      throw await response(fileAndFieldsResponder, request);
    }
  );
}

export function fileAndFieldsRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof FILE_AND_FIELDS_ROUTE, {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    }>)[] {
  return stub.requests.filter(isFileAndFieldsRequest).map((x) => x.request as StubRequestInfo<typeof FILE_AND_FIELDS_ROUTE, {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    }>);
}

export function clearFileAndFieldsRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isFileAndFieldsRequest);
}
