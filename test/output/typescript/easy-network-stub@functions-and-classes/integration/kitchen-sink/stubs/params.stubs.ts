import { allLocationsRequests, clearAllLocationsRequests, stubAllLocations } from './params/all-locations.stubs';
import { clearGetEncodedRequests, getEncodedRequests, stubGetEncoded } from './params/get-encoded.stubs';
import { clearPathStyleSimpleRequests, pathStyleSimpleRequests, stubPathStyleSimple } from './params/path-style-simple.stubs';
import { clearStyleMatrixRequests, stubStyleMatrix, styleMatrixRequests } from './params/style-matrix.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubAllLocations`) with an `EasyNetworkStubWrapper`.
 */
export class ParamsStubs extends EasyNetworkStubBase {
  public get allLocationsRequests(): ReturnType<typeof allLocationsRequests> {
    return allLocationsRequests(this.stubWrapper);
  }
  public get styleMatrixRequests(): ReturnType<typeof styleMatrixRequests> {
    return styleMatrixRequests(this.stubWrapper);
  }
  public get pathStyleSimpleRequests(): ReturnType<typeof pathStyleSimpleRequests> {
    return pathStyleSimpleRequests(this.stubWrapper);
  }
  public get getEncodedRequests(): ReturnType<typeof getEncodedRequests> {
    return getEncodedRequests(this.stubWrapper);
  }

  public stubAllLocations(response: Parameters<typeof stubAllLocations>[1]): this {
    stubAllLocations(this.stubWrapper, response);
    return this;
  }

  public stubStyleMatrix(response: Parameters<typeof stubStyleMatrix>[1]): this {
    stubStyleMatrix(this.stubWrapper, response);
    return this;
  }

  public stubPathStyleSimple(response: Parameters<typeof stubPathStyleSimple>[1]): this {
    stubPathStyleSimple(this.stubWrapper, response);
    return this;
  }

  public stubGetEncoded(response: Parameters<typeof stubGetEncoded>[1]): this {
    stubGetEncoded(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearAllLocationsRequests(this.stubWrapper);
    clearStyleMatrixRequests(this.stubWrapper);
    clearPathStyleSimpleRequests(this.stubWrapper);
    clearGetEncodedRequests(this.stubWrapper);
    super.reset();
  }
}
