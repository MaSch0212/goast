import { clearGetWidgetRequests, getWidgetRequests, stubGetWidget } from './widgets/get-widget.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubGetWidget`) with an `EasyNetworkStubWrapper`.
 */
export class WidgetsStubs extends EasyNetworkStubBase {
  public get getWidgetRequests(): ReturnType<typeof getWidgetRequests> {
    return getWidgetRequests(this.stubWrapper);
  }

  public stubGetWidget(response: Parameters<typeof stubGetWidget>[1]): this {
    stubGetWidget(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearGetWidgetRequests(this.stubWrapper);
    super.reset();
  }
}
