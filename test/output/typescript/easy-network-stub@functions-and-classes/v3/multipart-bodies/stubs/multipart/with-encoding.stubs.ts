import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const WITH_ENCODING_ROUTE = 'encoded' as const;

const withEncodingResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isWithEncodingRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === WITH_ENCODING_ROUTE;
}

export function stubWithEncoding(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    },
    typeof WITH_ENCODING_ROUTE,
    typeof withEncodingResponder
  >): StubHandle {
  return stub.stub2<{
    file?: Blob;
    label?: string;
    quantity?: number;
    active?: boolean;
  }>()(
    'POST',
    WITH_ENCODING_ROUTE,
    async (request) => {
      throw await response(withEncodingResponder, request);
    }
  );
}

export function withEncodingRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof WITH_ENCODING_ROUTE, {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    }>)[] {
  return stub.requests.filter(isWithEncodingRequest).map((x) => x.request as StubRequestInfo<typeof WITH_ENCODING_ROUTE, {
      file?: Blob;
      label?: string;
      quantity?: number;
      active?: boolean;
    }>);
}

export function clearWithEncodingRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isWithEncodingRequest);
}
