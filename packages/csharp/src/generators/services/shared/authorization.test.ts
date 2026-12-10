import { describe, expect, it } from 'vitest';

import { getEndpointAuthorization } from './authorization.ts';
import { createContext, createEndpoint } from './endpoint.test-utils.ts';

type Requirements = Record<string, string[]>[] | undefined;

function endpointWith(operation: Requirements, document: Requirements = undefined) {
  return createEndpoint('op', { $src: { component: { security: operation }, document: { security: document } } });
}

describe('getEndpointAuthorization', () => {
  const on = createContext(new Map(), { authorization: true });

  it('emits nothing while authorization is off', () => {
    expect(getEndpointAuthorization(createContext(), endpointWith([{ bearer: [] }]))).toBeNull();
  });

  it('emits nothing for an endpoint that declares no security, itself or through the document', () => {
    expect(getEndpointAuthorization(on, endpointWith(undefined))).toBeNull();
  });

  it('allows anonymous access for an empty security list or an empty requirement', () => {
    expect(getEndpointAuthorization(on, endpointWith([]))).toEqual({ kind: 'anonymous' });
    expect(getEndpointAuthorization(on, endpointWith(undefined, []))).toEqual({ kind: 'anonymous' });
    expect(getEndpointAuthorization(on, endpointWith([{ bearer: [] }, {}]))).toEqual({ kind: 'anonymous' });
  });

  it('ignores the $ref and $src the parser adds to a requirement', () => {
    const parsed = (requirement: Record<string, unknown>) => ({ ...requirement, $ref: undefined, $src: { path: '/' } });
    const endpoint = createEndpoint('op', {
      $src: { component: { security: [parsed({}), parsed({ bearer: ['Admin'] })] } },
    });
    const secured = createEndpoint('op', { $src: { component: { security: [parsed({ bearer: ['Admin'] })] } } });

    expect(getEndpointAuthorization(on, endpoint)).toEqual({ kind: 'anonymous' });
    expect(getEndpointAuthorization(on, secured)).toEqual({ kind: 'authorize', data: [{ policy: 'Admin' }] });
  });

  it('lets the security of the operation override the one of the document', () => {
    expect(getEndpointAuthorization(on, endpointWith([], [{ bearer: [] }]))).toEqual({ kind: 'anonymous' });
    expect(getEndpointAuthorization(on, endpointWith(undefined, [{ bearer: ['Admin'] }]))).toEqual({
      kind: 'authorize',
      data: [{ policy: 'Admin' }],
    });
  });

  it('maps every scope (or role) of a requirement to a policy and a scheme without scopes to authentication', () => {
    expect(getEndpointAuthorization(on, endpointWith([{ bearer: ['UserOnly', 'Admin'], apiKey: [] }]))).toEqual({
      kind: 'authorize',
      data: [{ policy: 'UserOnly' }, { policy: 'Admin' }],
    });
    expect(getEndpointAuthorization(on, endpointWith([{ bearer: [], apiKey: [] }]))).toEqual({
      kind: 'authorize',
      data: [{}],
    });
  });

  it('drops duplicate data', () => {
    expect(getEndpointAuthorization(on, endpointWith([{ bearer: ['Admin'], apiKey: ['Admin'] }]))).toEqual({
      kind: 'authorize',
      data: [{ policy: 'Admin' }],
    });
  });

  it('only requires authentication for alternative requirements, which attributes cannot express', () => {
    expect(getEndpointAuthorization(on, endpointWith([{ bearer: ['Admin'] }, { apiKey: [] }]))).toEqual({
      kind: 'authorize',
      data: [{}],
    });
  });

  it('maps a scheme and its scopes through a custom mapping', () => {
    const ctx = createContext(new Map(), {
      authorization: (scheme, scopes) => ({ authenticationSchemes: [scheme], roles: scopes }),
    });

    expect(getEndpointAuthorization(ctx, endpointWith([{ bearer: ['Admin', 'User'] }]))).toEqual({
      kind: 'authorize',
      data: [{ authenticationSchemes: ['bearer'], roles: ['Admin', 'User'] }],
    });
  });
});
