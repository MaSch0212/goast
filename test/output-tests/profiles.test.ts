import { describe, expect, it } from 'vitest';

import { OpenApiGenerator } from '@goast/core';

import { profiles } from './profiles.ts';

describe('profiles', () => {
  it('covers all thirty-three generator and config combinations', () => {
    expect(profiles).toHaveLength(33);
  });

  it('uses a unique language and name pair per profile', () => {
    const keys = profiles.map((p) => `${p.language}/${p.name}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('uses names that are safe as path segments', () => {
    for (const profile of profiles) {
      expect(profile.name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*(@[a-z0-9]+(-[a-z0-9]+)*)?$/);
    }
  });

  it('returns a chainable generator from configure', () => {
    for (const profile of profiles) {
      const configured = profile.configure(new OpenApiGenerator({ outputDir: 'unused', newLine: '\n' }));
      expect(typeof configured.parseAndGenerate).toBe('function');
    }
  });

  it('covers every generator that ships in the three packages', () => {
    const names = profiles.map((p) => `${p.language}/${p.name}`);
    for (const expected of [
      'kotlin/models@sb3',
      'kotlin/spring-controllers@sb3',
      'kotlin/spring-controllers@sb3-strict',
      'kotlin/spring-reactive-web-clients@sb3',
      'kotlin/okhttp3-clients@sb3',
      'typescript/models',
      'typescript/fetch-clients',
      'typescript/angular-services',
      'typescript/k6-clients',
      'typescript/easy-network-stub',
      'csharp/models',
      'csharp/models-mutable',
      'csharp/http-clients',
      'csharp/controllers',
      'csharp/fastendpoints',
      'csharp/minimal-apis',
      'go/models',
      'go/servers',
      'go/clients',
    ]) {
      expect(names).toContain(expected);
    }
  });

  it('crosses every Kotlin generator with both Spring Boot versions', () => {
    const kotlin = profiles.filter((p) => p.language === 'kotlin').map((p) => p.name);
    for (const name of kotlin.filter((n) => n.includes('@sb3'))) {
      expect(kotlin).toContain(name.replace('@sb3', '@sb4'));
    }
  });
});
