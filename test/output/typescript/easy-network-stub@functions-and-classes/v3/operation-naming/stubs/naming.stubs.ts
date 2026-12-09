import { clearDeleteItemsIdRequests, deleteItemsIdRequests, stubDeleteItemsId } from './naming/delete-items-id.stubs';
import { clearGetABCDERequests, getABCDERequests, stubGetABCDE } from './naming/get-a-b-c-d-e.stubs';
import { clearGetItemsIdSubItemsSubIdRequests, getItemsIdSubItemsSubIdRequests, stubGetItemsIdSubItemsSubId } from './naming/get-items-id-sub-items-sub-id.stubs';
import { clearGetItemsIdRequests, getItemsIdRequests, stubGetItemsId } from './naming/get-items-id.stubs';
import { clearGetItemsRequests, getItemsRequests, stubGetItems } from './naming/get-items.stubs';
import { clearGetWithSummaryRequests, getWithSummaryRequests, stubGetWithSummary } from './naming/get-with-summary.stubs';
import { clearGetRequests, getRequests, stubGet } from './naming/get.stubs';
import { clearHeadItemsRequests, headItemsRequests, stubHeadItems } from './naming/head-items.stubs';
import { clearOptionsItemsRequests, optionsItemsRequests, stubOptionsItems } from './naming/options-items.stubs';
import { clearPatchItemsIdRequests, patchItemsIdRequests, stubPatchItemsId } from './naming/patch-items-id.stubs';
import { clearPostItemsRequests, postItemsRequests, stubPostItems } from './naming/post-items.stubs';
import { clearPutItemsIdRequests, putItemsIdRequests, stubPutItemsId } from './naming/put-items-id.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubGetItems`) with an `EasyNetworkStubWrapper`.
 */
export class NamingStubs extends EasyNetworkStubBase {
  public get getItemsRequests(): ReturnType<typeof getItemsRequests> {
    return getItemsRequests(this.stubWrapper);
  }
  public get postItemsRequests(): ReturnType<typeof postItemsRequests> {
    return postItemsRequests(this.stubWrapper);
  }
  public get optionsItemsRequests(): ReturnType<typeof optionsItemsRequests> {
    return optionsItemsRequests(this.stubWrapper);
  }
  public get headItemsRequests(): ReturnType<typeof headItemsRequests> {
    return headItemsRequests(this.stubWrapper);
  }
  public get getItemsIdRequests(): ReturnType<typeof getItemsIdRequests> {
    return getItemsIdRequests(this.stubWrapper);
  }
  public get putItemsIdRequests(): ReturnType<typeof putItemsIdRequests> {
    return putItemsIdRequests(this.stubWrapper);
  }
  public get deleteItemsIdRequests(): ReturnType<typeof deleteItemsIdRequests> {
    return deleteItemsIdRequests(this.stubWrapper);
  }
  public get patchItemsIdRequests(): ReturnType<typeof patchItemsIdRequests> {
    return patchItemsIdRequests(this.stubWrapper);
  }
  public get getItemsIdSubItemsSubIdRequests(): ReturnType<typeof getItemsIdSubItemsSubIdRequests> {
    return getItemsIdSubItemsSubIdRequests(this.stubWrapper);
  }
  public get getRequests(): ReturnType<typeof getRequests> {
    return getRequests(this.stubWrapper);
  }
  public get getABCDERequests(): ReturnType<typeof getABCDERequests> {
    return getABCDERequests(this.stubWrapper);
  }
  public get getWithSummaryRequests(): ReturnType<typeof getWithSummaryRequests> {
    return getWithSummaryRequests(this.stubWrapper);
  }

  public stubGetItems(response: Parameters<typeof stubGetItems>[1]): this {
    stubGetItems(this.stubWrapper, response);
    return this;
  }

  public stubPostItems(response: Parameters<typeof stubPostItems>[1]): this {
    stubPostItems(this.stubWrapper, response);
    return this;
  }

  public stubOptionsItems(response: Parameters<typeof stubOptionsItems>[1]): this {
    stubOptionsItems(this.stubWrapper, response);
    return this;
  }

  public stubHeadItems(response: Parameters<typeof stubHeadItems>[1]): this {
    stubHeadItems(this.stubWrapper, response);
    return this;
  }

  public stubGetItemsId(response: Parameters<typeof stubGetItemsId>[1]): this {
    stubGetItemsId(this.stubWrapper, response);
    return this;
  }

  public stubPutItemsId(response: Parameters<typeof stubPutItemsId>[1]): this {
    stubPutItemsId(this.stubWrapper, response);
    return this;
  }

  public stubDeleteItemsId(response: Parameters<typeof stubDeleteItemsId>[1]): this {
    stubDeleteItemsId(this.stubWrapper, response);
    return this;
  }

  public stubPatchItemsId(response: Parameters<typeof stubPatchItemsId>[1]): this {
    stubPatchItemsId(this.stubWrapper, response);
    return this;
  }

  public stubGetItemsIdSubItemsSubId(response: Parameters<typeof stubGetItemsIdSubItemsSubId>[1]): this {
    stubGetItemsIdSubItemsSubId(this.stubWrapper, response);
    return this;
  }

  public stubGet(response: Parameters<typeof stubGet>[1]): this {
    stubGet(this.stubWrapper, response);
    return this;
  }

  public stubGetABCDE(response: Parameters<typeof stubGetABCDE>[1]): this {
    stubGetABCDE(this.stubWrapper, response);
    return this;
  }

  public stubGetWithSummary(response: Parameters<typeof stubGetWithSummary>[1]): this {
    stubGetWithSummary(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearGetItemsRequests(this.stubWrapper);
    clearPostItemsRequests(this.stubWrapper);
    clearOptionsItemsRequests(this.stubWrapper);
    clearHeadItemsRequests(this.stubWrapper);
    clearGetItemsIdRequests(this.stubWrapper);
    clearPutItemsIdRequests(this.stubWrapper);
    clearDeleteItemsIdRequests(this.stubWrapper);
    clearPatchItemsIdRequests(this.stubWrapper);
    clearGetItemsIdSubItemsSubIdRequests(this.stubWrapper);
    clearGetRequests(this.stubWrapper);
    clearGetABCDERequests(this.stubWrapper);
    clearGetWithSummaryRequests(this.stubWrapper);
    super.reset();
  }
}
