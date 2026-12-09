import { EasyNetworkStub } from 'easy-network-stub';

import { BlobsStubs } from './stubs/blobs.stubs';
import { ParamsStubs } from './stubs/params.stubs';
import { PetsStubs } from './stubs/pets.stubs';
import { WidgetsStubs } from './stubs/widgets.stubs';
import { EasyNetworkStubWrapper, createEasyNetworkStubGroup } from './utils/easy-network-stub.utils';

import type { EasyNetworkStubGroup, EasyNetworkStubWrapperOptions, StubRequestItem } from './utils/easy-network-stub.utils';

export { BlobsStubs } from './stubs/blobs.stubs';
export { clearUploadBlobRequests, stubUploadBlob, uploadBlobRequests } from './stubs/blobs/upload-blob.stubs';
export { ParamsStubs } from './stubs/params.stubs';
export { allLocationsRequests, clearAllLocationsRequests, stubAllLocations } from './stubs/params/all-locations.stubs';
export { clearGetEncodedRequests, getEncodedRequests, stubGetEncoded } from './stubs/params/get-encoded.stubs';
export { clearPathStyleSimpleRequests, pathStyleSimpleRequests, stubPathStyleSimple } from './stubs/params/path-style-simple.stubs';
export { clearStyleMatrixRequests, stubStyleMatrix, styleMatrixRequests } from './stubs/params/style-matrix.stubs';
export { PetsStubs } from './stubs/pets.stubs';
export { addPetNoteRequests, clearAddPetNoteRequests, stubAddPetNote } from './stubs/pets/add-pet-note.stubs';
export { clearCreatePetRequests, createPetRequests, stubCreatePet } from './stubs/pets/create-pet.stubs';
export { clearDeletePetRequests, deletePetRequests, stubDeletePet } from './stubs/pets/delete-pet.stubs';
export { clearGetPetRequests, getPetRequests, stubGetPet } from './stubs/pets/get-pet.stubs';
export { clearUpdatePetRequests, stubUpdatePet, updatePetRequests } from './stubs/pets/update-pet.stubs';
export { clearUploadPetPhotoRequests, stubUploadPetPhoto, uploadPetPhotoRequests } from './stubs/pets/upload-pet-photo.stubs';
export { WidgetsStubs } from './stubs/widgets.stubs';
export { clearGetWidgetRequests, getWidgetRequests, stubGetWidget } from './stubs/widgets/get-widget.stubs';
export { EasyNetworkStubWrapper, createStandaloneEasyNetworkStubGroup } from './utils/easy-network-stub.utils';


/**
 * @deprecated Create the stub groups on their own with `createStandaloneEasyNetworkStubGroup`, e.g. `createStandaloneEasyNetworkStubGroup(stub, PetsStubs)`.
 * This class references the stubs of all tags.
 */
export class ApiStubs {
  private readonly _stubWrapper: EasyNetworkStubWrapper;
  private _pets?: EasyNetworkStubGroup<PetsStubs, this>;
  private _widgets?: EasyNetworkStubGroup<WidgetsStubs, this>;
  private _blobs?: EasyNetworkStubGroup<BlobsStubs, this>;
  private _params?: EasyNetworkStubGroup<ParamsStubs, this>;

  constructor(stub: EasyNetworkStub, options?: Partial<EasyNetworkStubWrapperOptions>) {
    this._stubWrapper = new EasyNetworkStubWrapper(stub, options);
  }

  public get requests(): readonly (StubRequestItem)[] {
    return this._stubWrapper.requests;
  }
  public get pets(): EasyNetworkStubGroup<PetsStubs, this> {
    return this._pets ??= createEasyNetworkStubGroup(this, this._stubWrapper, PetsStubs);
  }
  public get widgets(): EasyNetworkStubGroup<WidgetsStubs, this> {
    return this._widgets ??= createEasyNetworkStubGroup(this, this._stubWrapper, WidgetsStubs);
  }
  public get blobs(): EasyNetworkStubGroup<BlobsStubs, this> {
    return this._blobs ??= createEasyNetworkStubGroup(this, this._stubWrapper, BlobsStubs);
  }
  public get params(): EasyNetworkStubGroup<ParamsStubs, this> {
    return this._params ??= createEasyNetworkStubGroup(this, this._stubWrapper, ParamsStubs);
  }

  public resetStubs(): this {
    this._pets?.reset();
    this._widgets?.reset();
    this._blobs?.reset();
    this._params?.reset();
    return this;
  }
}
