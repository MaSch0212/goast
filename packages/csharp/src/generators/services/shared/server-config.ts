import type { ApiEndpoint, ApiService, DefaultGenerationProviderConfig } from '@goast/core';

import { type CSharpGeneratorConfig, defaultCSharpGeneratorConfig } from '../../../config.ts';
import type { CSharpModelsGeneratorOutput } from '../../models/index.ts';

/**
 * The configuration every server generator (controllers, minimal APIs, FastEndpoints) shares.
 *
 * `mode` is a single-value union today: it is the seam a later non-strict mode plugs into without changing the shape
 * of the config.
 */
export type CSharpServerGeneratorConfig = CSharpGeneratorConfig & {
  /**
   * The suffix to append to the root namespace for generated server code.
   */
  namespaceSuffix: string | ((service: ApiService | null) => string);

  /**
   * How the generated server code treats responses. In `strict` mode a handler returns the generated result type
   * of its endpoint and can only produce documented responses.
   * @default 'strict'
   */
  mode: 'strict';

  /**
   * The base path every route of a service is placed under. Defaults to the path of the first server of the spec.
   * A string replaces the base path, a `RegExp` extracts the first match and a function computes it.
   */
  basePath?: string | RegExp | ((basePath: string, service: ApiService) => string);

  /**
   * Modifies the path of an endpoint before it is turned into a route.
   */
  pathModifier?: RegExp | ((path: string, endpoint: ApiEndpoint) => string);

  /**
   * Whether to turn the `security` of an endpoint (its own, or else the document's) into authorization metadata:
   * `[AllowAnonymous]`/`[Authorize]` on actions, `AllowAnonymous()`/`RequireAuthorization()` on minimal API routes and
   * `AllowAnonymous()`/`Policies()`/`Roles()`/`AuthSchemes()` in FastEndpoints.
   *
   * - `false`: no authorization metadata; authorization is configured by hand.
   * - `true`: an endpoint whose security is empty, or contains an empty requirement, allows anonymous access. Every
   *   scope (for non-OAuth schemes: role) of a requirement becomes a policy of the same name, and a scheme without
   *   scopes requires an authenticated user. The policies must be registered with the authorization services.
   * - a function: maps one scheme of a requirement and its scopes to the authorization data it stands for.
   *
   * Every data of a requirement must be satisfied. Alternative requirements cannot be expressed through attributes,
   * so an endpoint with more than one only requires an authenticated user.
   * @default false
   */
  authorization: boolean | CSharpAuthorizationMapping;
};

/** The authorization one scheme of a security requirement stands for, like an `[Authorize]` attribute. */
export type CSharpAuthorizeData = {
  /** The name of the policy that must be satisfied. */
  policy?: string;
  /** The roles of which the user must have one. */
  roles?: string[];
  /** The authentication schemes the user is authenticated with. */
  authenticationSchemes?: string[];
};

/** Maps one scheme of a security requirement and its scopes (or roles) to the authorization data it stands for. */
export type CSharpAuthorizationMapping = (
  scheme: string,
  scopes: string[],
  endpoint: ApiEndpoint,
) => CSharpAuthorizeData | CSharpAuthorizeData[];

export const defaultCSharpServerGeneratorConfig: DefaultGenerationProviderConfig<CSharpServerGeneratorConfig> = {
  ...defaultCSharpGeneratorConfig,

  namespaceSuffix: '.Server',
  mode: 'strict',
  authorization: false,
};

/** The input every server generator needs: the output of the models generator. */
export type CSharpServerGeneratorInput = CSharpModelsGeneratorOutput;

/**
 * The part of a generator context the shared server helpers read. Every server generator's context satisfies it
 * structurally.
 */
export type CSharpServerContext = {
  config: CSharpServerGeneratorConfig;
  input: CSharpServerGeneratorInput;
};
