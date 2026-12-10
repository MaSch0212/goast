import type { ApiEndpoint } from '@goast/core';

import type { CSharpAuthorizationMapping, CSharpAuthorizeData, CSharpServerContext } from './server-config.ts';

/** How an endpoint is authorized: it allows anonymous access, or every data must be satisfied. */
export type EndpointAuthorization = { kind: 'anonymous' } | { kind: 'authorize'; data: CSharpAuthorizeData[] };

/** Every scope is a policy of the same name; a scheme without scopes requires an authenticated user. */
const defaultMapping: CSharpAuthorizationMapping = (_scheme, scopes) =>
  scopes.length === 0 ? {} : scopes.map((policy) => ({ policy }));

/**
 * The authorization the `security` of an endpoint stands for (see `CSharpServerGeneratorConfig.authorization`), or
 * `null` if none is to be emitted: authorization is off, or neither the endpoint nor the document declares security.
 */
export function getEndpointAuthorization(
  ctx: CSharpServerContext,
  endpoint: ApiEndpoint,
): EndpointAuthorization | null {
  const { authorization } = ctx.config;
  if (!authorization) return null;

  const requirements = endpoint.$src?.component?.security ?? endpoint.$src?.document?.security;
  if (!requirements) return null;
  const schemes = requirements.map(getSchemes);
  if (schemes.length === 0 || schemes.some((x) => x.length === 0)) return { kind: 'anonymous' };
  if (schemes.length > 1) return { kind: 'authorize', data: [{}] };

  const mapping = authorization === true ? defaultMapping : authorization;
  const data = schemes[0].flatMap(([scheme, scopes]) => mapping(scheme, scopes, endpoint));
  // Every data already requires an authenticated user, so data without properties only counts on its own.
  const unique = [...new Map(data.map((x) => [JSON.stringify(getAuthorizeProperties(x)), x])).values()];
  const specific = unique.filter((x) => getAuthorizeProperties(x).length > 0);
  return { kind: 'authorize', data: specific.length > 0 ? specific : [{}] };
}

/** The schemes of a security requirement and their scopes, without the `$ref` and `$src` of the parsed object. */
function getSchemes(requirement: Record<string, unknown>): [scheme: string, scopes: string[]][] {
  return Object.entries(requirement)
    .filter(([key]) => key !== '$ref' && key !== '$src')
    .map(([scheme, scopes]) => [scheme, Array.isArray(scopes) ? scopes : []]);
}

/** The properties of an `[Authorize]` attribute (or `AuthorizeAttribute`) for a data, in declaration order. */
export function getAuthorizeProperties(data: CSharpAuthorizeData): [name: string, value: string][] {
  const properties: [string, string][] = [];
  if (data.policy !== undefined) properties.push(['Policy', data.policy]);
  if (data.roles?.length) properties.push(['Roles', data.roles.join(',')]);
  if (data.authenticationSchemes?.length) {
    properties.push(['AuthenticationSchemes', data.authenticationSchemes.join(',')]);
  }
  return properties;
}
