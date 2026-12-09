import { EasyNetworkStubWrapper, getStubResponder } from '../../utils/easy-network-stub.utils';

import type { StubHandle } from 'easy-network-stub';

import type { StrictRouteResponseCallback, StubRequestInfo, StubRequestItem } from '../../utils/easy-network-stub.utils';

const UPLOAD_PET_PHOTO_ROUTE = 'pets/{id:string}/photo' as const;

const uploadPetPhotoResponder = getStubResponder<{
    200: never;
    401: never;
    403: never;
    500: never;
  }>();

function isUploadPetPhotoRequest(item: StubRequestItem): boolean {
  return item.method === 'POST' && item.route === UPLOAD_PET_PHOTO_ROUTE;
}

export function stubUploadPetPhoto(stub: EasyNetworkStubWrapper, response: StrictRouteResponseCallback<
    {
      file: Blob;
      caption?: string;
    },
    typeof UPLOAD_PET_PHOTO_ROUTE,
    typeof uploadPetPhotoResponder
  >): StubHandle {
  return stub.stub2<{
    file: Blob;
    caption?: string;
  }>()(
    'POST',
    UPLOAD_PET_PHOTO_ROUTE,
    async (request) => {
      throw await response(uploadPetPhotoResponder, request);
    }
  );
}

export function uploadPetPhotoRequests(stub: EasyNetworkStubWrapper): readonly (StubRequestInfo<typeof UPLOAD_PET_PHOTO_ROUTE, {
      file: Blob;
      caption?: string;
    }>)[] {
  return stub.requests.filter(isUploadPetPhotoRequest).map((x) => x.request as StubRequestInfo<typeof UPLOAD_PET_PHOTO_ROUTE, {
      file: Blob;
      caption?: string;
    }>);
}

export function clearUploadPetPhotoRequests(stub: EasyNetworkStubWrapper): void {
  stub.clearRequests(isUploadPetPhotoRequest);
}
