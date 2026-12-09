export { checkResourcePermission } from './operations/resources/check-resource-permission';
export { getPermittedResources } from './operations/resources/get-permitted-resources';
export { grantResourcePermission } from './operations/resources/grant-resource-permission';
export { listResources } from './operations/resources/list-resources';
export { ResourcesService } from './services/resources.service';
export { createApiClient, injectApiClient } from './utils/api-client';
export { ApiConfiguration } from './utils/api-configuration';
export { provideApi } from './utils/provide';

export type { ApiClient } from './utils/api-client';
