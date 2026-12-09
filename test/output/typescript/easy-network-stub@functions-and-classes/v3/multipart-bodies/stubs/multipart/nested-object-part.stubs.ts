import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const NESTED_OBJECT_PART_ROUTE = 'nested' as const;

const nestedObjectPartResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isNestedObjectPartRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === NESTED_OBJECT_PART_ROUTE;
}

export function stubNestedObjectPart(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      metadata?: {
        author?: string;
        version?: number;
      };
    },
    typeof NESTED_OBJECT_PART_ROUTE,
    typeof nestedObjectPartResponder
  >): StubHandle {
  return stub.stub2<{
    metadata?: {
      author?: string;
      version?: number;
    };
  }>()(
    'POST',
    NESTED_OBJECT_PART_ROUTE,
    async (request) => {
      throw await response(nestedObjectPartResponder, request);
    }
  );
}

export function nestedObjectPartRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof NESTED_OBJECT_PART_ROUTE, {
      metadata?: {
        author?: string;
        version?: number;
      };
    }>)[] {
  return stub.requests.filter(isNestedObjectPartRequest).map((x) => x.request as StubRequestInfo<typeof NESTED_OBJECT_PART_ROUTE, {
      metadata?: {
        author?: string;
        version?: number;
      };
    }>);
}

export function clearNestedObjectPartRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isNestedObjectPartRequest);
}
