import type { OpenApiGenerator } from '@goast/core';
import type { SpecVersionDir } from '@goast/test-harness';

import { CSharpModelsGenerator } from '../../packages/csharp/src/generators/models/models-generator.ts';
import { CSharpHttpClientsGenerator } from '../../packages/csharp/src/generators/services/http-clients/http-clients-generator.ts';
import { CSharpControllersGenerator } from '../../packages/csharp/src/generators/services/controllers/controllers-generator.ts';
import { CSharpFastEndpointsGenerator } from '../../packages/csharp/src/generators/services/fast-endpoints/fast-endpoints-generator.ts';
import { CSharpMinimalApisGenerator } from '../../packages/csharp/src/generators/services/minimal-apis/minimal-apis-generator.ts';
import { GoModelsGenerator } from '../../packages/go/src/generators/models/models-generator.ts';
import { GoClientsGenerator } from '../../packages/go/src/generators/clients/clients-generator.ts';
import { GoServersGenerator } from '../../packages/go/src/generators/servers/servers-generator.ts';
import { KotlinModelsGenerator } from '../../packages/kotlin/src/generators/models/models-generator.ts';
import { KotlinOkHttp3ClientsGenerator } from '../../packages/kotlin/src/generators/services/okhttp3-clients/okhttp3-clients-generator.ts';
import { KotlinSpringControllersGenerator } from '../../packages/kotlin/src/generators/services/spring-controllers/spring-controllers-generator.ts';
import { KotlinSpringReactiveWebClientsGenerator } from '../../packages/kotlin/src/generators/services/spring-reactive-web-clients/spring-reactive-web-clients-generator.ts';
import { TypeScriptModelsGenerator } from '../../packages/typescript/src/generators/models/models-generator.ts';
import { TypeScriptAngularServicesGenerator } from '../../packages/typescript/src/generators/services/angular-services/angular-services-generator.ts';
import { TypeScriptEasyNetworkStubsGenerator } from '../../packages/typescript/src/generators/services/easy-network-stub/easy-network-stubs-generator.ts';
import { TypeScriptFetchClientsGenerator } from '../../packages/typescript/src/generators/services/fetch-clients/fetch-clients-generator.ts';
import { TypeScriptK6ClientsGenerator } from '../../packages/typescript/src/generators/services/k6-clients/k6-clients-generator.ts';

/**
 * One generator plus one config variant. Config changes output, so each variant is its own profile
 * and its own snapshot tree.
 */
export type Profile = {
  /** Snapshot path segment, e.g. `spring-controllers@sb3-strict`. */
  name: string;
  /** Language directory under `test/output/`. */
  language: 'csharp' | 'go' | 'kotlin' | 'typescript';
  /** Corpus versions this profile runs against. */
  versions: 'all' | SpecVersionDir[];
  /** The specs (by name) of those versions this profile runs against, for a config that only fits them. All when omitted. */
  specs?: string[];
  /** Chains the generators and config this profile represents. */
  configure: (generator: OpenApiGenerator) => any;
};

/** `__test__` makes the generators stamp `__source__` provenance into their returned state. */
const base = { __test__: true } as any;

const typeMappings = { ...base, typeMappings: { ProblemDetail: 'Microsoft.AspNetCore.Mvc.ProblemDetails' } };
// Emits a policy, roles and authentication schemes, so the generated code of each is compiled; `authorization: true`
// (scopes as policies) is covered by the unit tests.
const authorization = {
  ...base,
  authorization: (scheme: string, scopes: string[]) =>
    scopes.length === 0
      ? { roles: ['user'], authenticationSchemes: [scheme] }
      : scopes.map((policy) => ({ policy, authenticationSchemes: [scheme] })),
};

const kotlin = (springBootVersion: 3 | 4) => ({ ...base, springBootVersion }) as any;

export const profiles: Profile[] = [
  // Kotlin. springBootVersion sits on the shared KotlinGeneratorConfig base, so it varies all four.
  ...([3, 4] as const).flatMap((sb): Profile[] => {
    const config = kotlin(sb);
    return [
      {
        name: `models@sb${sb}`,
        language: 'kotlin',
        versions: 'all',
        configure: (g) => g.useType(KotlinModelsGenerator, config),
      },
      {
        name: `spring-controllers@sb${sb}`,
        language: 'kotlin',
        versions: 'all',
        configure: (g) => g.useType(KotlinModelsGenerator, config).useType(KotlinSpringControllersGenerator, config),
      },
      {
        name: `spring-controllers@sb${sb}-strict`,
        language: 'kotlin',
        versions: 'all',
        configure: (g) =>
          g
            .useType(KotlinModelsGenerator, config)
            .useType(KotlinSpringControllersGenerator, { ...config, strictResponseEntities: true }),
      },
      {
        name: `spring-reactive-web-clients@sb${sb}`,
        language: 'kotlin',
        versions: 'all',
        configure: (g) =>
          g.useType(KotlinModelsGenerator, config).useType(KotlinSpringReactiveWebClientsGenerator, config),
      },
      {
        name: `okhttp3-clients@sb${sb}`,
        language: 'kotlin',
        versions: 'all',
        configure: (g) => g.useType(KotlinModelsGenerator, config).useType(KotlinOkHttp3ClientsGenerator, config),
      },
    ];
  }),

  // C#.
  {
    name: 'models',
    language: 'csharp',
    versions: 'all',
    configure: (g) => g.useType(CSharpModelsGenerator, base),
  },
  {
    name: 'models-mutable',
    language: 'csharp',
    versions: 'all',
    configure: (g) => g.useType(CSharpModelsGenerator, { ...base, immutableTypes: false }),
  },
  {
    name: 'http-clients',
    language: 'csharp',
    versions: 'all',
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpHttpClientsGenerator, base),
  },
  {
    name: 'controllers',
    language: 'csharp',
    versions: 'all',
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpControllersGenerator, base),
  },
  {
    name: 'fastendpoints',
    language: 'csharp',
    versions: 'all',
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpFastEndpointsGenerator, base),
  },
  {
    name: 'minimal-apis',
    language: 'csharp',
    versions: 'all',
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpMinimalApisGenerator, base),
  },
  // typeMappings names schemas of one spec, and a key that matches no schema is an error.
  {
    name: 'http-clients@type-mappings',
    language: 'csharp',
    versions: ['v3'],
    specs: ['type-mappings'],
    configure: (g) => g.useType(CSharpModelsGenerator, typeMappings).useType(CSharpHttpClientsGenerator, base),
  },
  {
    name: 'controllers@type-mappings',
    language: 'csharp',
    versions: ['v3'],
    specs: ['type-mappings'],
    configure: (g) => g.useType(CSharpModelsGenerator, typeMappings).useType(CSharpControllersGenerator, base),
  },
  {
    name: 'fastendpoints@type-mappings',
    language: 'csharp',
    versions: ['v3'],
    specs: ['type-mappings'],
    configure: (g) => g.useType(CSharpModelsGenerator, typeMappings).useType(CSharpFastEndpointsGenerator, base),
  },
  {
    name: 'minimal-apis@type-mappings',
    language: 'csharp',
    versions: ['v3'],
    specs: ['type-mappings'],
    configure: (g) => g.useType(CSharpModelsGenerator, typeMappings).useType(CSharpMinimalApisGenerator, base),
  },
  // Authorization from `security` changes only the specs that declare it.
  {
    name: 'controllers@authorization',
    language: 'csharp',
    versions: ['v3'],
    specs: ['security-schemes'],
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpControllersGenerator, authorization),
  },
  {
    name: 'fastendpoints@authorization',
    language: 'csharp',
    versions: ['v3'],
    specs: ['security-schemes'],
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpFastEndpointsGenerator, authorization),
  },
  {
    name: 'minimal-apis@authorization',
    language: 'csharp',
    versions: ['v3'],
    specs: ['security-schemes'],
    configure: (g) => g.useType(CSharpModelsGenerator, base).useType(CSharpMinimalApisGenerator, authorization),
  },

  // TypeScript.
  {
    name: 'models',
    language: 'typescript',
    versions: 'all',
    configure: (g) => g.useType(TypeScriptModelsGenerator, base),
  },
  {
    name: 'fetch-clients',
    language: 'typescript',
    versions: 'all',
    configure: (g) => g.useType(TypeScriptModelsGenerator, base).useType(TypeScriptFetchClientsGenerator, base),
  },
  {
    name: 'angular-services',
    language: 'typescript',
    versions: 'all',
    configure: (g) => g.useType(TypeScriptModelsGenerator, base).useType(TypeScriptAngularServicesGenerator, base),
  },
  {
    name: 'angular-services@functions-and-classes',
    language: 'typescript',
    versions: 'all',
    configure: (g) =>
      g
        .useType(TypeScriptModelsGenerator, base)
        .useType(TypeScriptAngularServicesGenerator, { ...base, clientStyle: 'functions-and-classes' }),
  },
  {
    name: 'k6-clients',
    language: 'typescript',
    versions: 'all',
    configure: (g) => g.useType(TypeScriptModelsGenerator, base).useType(TypeScriptK6ClientsGenerator, base),
  },
  {
    name: 'easy-network-stub',
    language: 'typescript',
    versions: 'all',
    configure: (g) => g.useType(TypeScriptModelsGenerator, base).useType(TypeScriptEasyNetworkStubsGenerator, base),
  },
  {
    name: 'easy-network-stub@functions-and-classes',
    language: 'typescript',
    versions: 'all',
    configure: (g) =>
      g
        .useType(TypeScriptModelsGenerator, base)
        .useType(TypeScriptEasyNetworkStubsGenerator, { ...base, stubStyle: 'functions-and-classes' }),
  },

  // Go.
  {
    name: 'models',
    language: 'go',
    versions: 'all',
    configure: (g) => g.useType(GoModelsGenerator, base),
  },
  {
    name: 'servers',
    language: 'go',
    versions: 'all',
    configure: (g) => g.useType(GoModelsGenerator, base).useType(GoServersGenerator, base),
  },
  {
    name: 'clients',
    language: 'go',
    versions: 'all',
    configure: (g) => g.useType(GoModelsGenerator, base).useType(GoClientsGenerator, base),
  },
];
