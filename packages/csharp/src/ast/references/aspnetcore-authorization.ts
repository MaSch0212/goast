import { csReference, type CsReferenceFactory } from '../nodes/reference.ts';

// Microsoft.AspNetCore.Authorization
export const allowAnonymous: CsReferenceFactory = csReference.factory(
  'AllowAnonymous',
  'Microsoft.AspNetCore.Authorization',
);
export const authorize: CsReferenceFactory = csReference.factory('Authorize', 'Microsoft.AspNetCore.Authorization');
export const authorizeAttribute: CsReferenceFactory = csReference.factory(
  'AuthorizeAttribute',
  'Microsoft.AspNetCore.Authorization',
);
