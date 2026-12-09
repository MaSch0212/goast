import { HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { getWidget } from '../operations/widgets/get-widget';
import { ApiBaseService } from '../utils/api-base-service';
import { createApiClient } from '../utils/api-client';

import type { GetWidgetApiResponse } from '../models/responses/widgets-responses.model';
import type { GetWidgetParams } from '../operations/widgets/get-widget';
import type { AbortablePromise } from '../utils/angular-service.utils';

/**
 * @deprecated Use the endpoint functions instead (e.g. `getWidget`) with `injectApiClient()`.
 */
@Injectable({
    providedIn: 'root',
  })
export class WidgetsService extends ApiBaseService {
  public getWidget(params: GetWidgetParams, context?: HttpContext): AbortablePromise<GetWidgetApiResponse> {
    return getWidget(createApiClient(this.http, () => this.rootUrl), params, context);
  }
}
