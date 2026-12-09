import { describe, expect, it, vi } from 'vitest';

import type { EasyNetworkStub } from 'easy-network-stub';

import {
  createStandaloneEasyNetworkStubGroup,
  EasyNetworkStubBase,
} from '../../../../assets/stubs/easy-network-stub/easy-network-stub.utils.ts';

function fakeStub() {
  const stub = {
    stub: vi.fn<(method: string, route: string, response: unknown) => void>(),
    unregisterAll: vi.fn<() => void>(),
  };
  return stub as typeof stub & EasyNetworkStub;
}

class PetsStubs extends EasyNetworkStubBase {
  public readonly getPetRequests: unknown[] = [];

  public get wrapper() {
    return this.stubWrapper;
  }

  public stubGetPet(): this {
    this.stubWrapper.stub('GET', 'pets', () => undefined);
    return this;
  }

  public override reset(): void {
    this.getPetRequests.length = 0;
    super.reset();
  }
}

class StatusStubs extends EasyNetworkStubBase {
  public get wrapper() {
    return this.stubWrapper;
  }
}

describe('createStandaloneEasyNetworkStubGroup', () => {
  it('shares one wrapper between the groups of the same stub', () => {
    const stub = fakeStub();
    const pets = createStandaloneEasyNetworkStubGroup(stub, PetsStubs, { rememberRequests: true });
    const status = createStandaloneEasyNetworkStubGroup(stub, StatusStubs);

    expect(pets.wrapper).toBe(status.wrapper);
    expect(pets.wrapper.wrappedStub).toBe(stub);
    expect(pets.wrapper.options.rememberRequests).toBe(true);
  });

  it('uses a separate wrapper for another stub', () => {
    const pets = createStandaloneEasyNetworkStubGroup(fakeStub(), PetsStubs);
    const status = createStandaloneEasyNetworkStubGroup(fakeStub(), StatusStubs);

    expect(pets.wrapper).not.toBe(status.wrapper);
  });

  it('resets only the requests of the group, not the stubs of other groups', () => {
    const stub = fakeStub();
    const pets = createStandaloneEasyNetworkStubGroup(stub, PetsStubs);
    pets.getPetRequests.push({});

    pets.reset();

    expect(pets.getPetRequests).toEqual([]);
    expect(stub.unregisterAll).not.toHaveBeenCalled();
  });

  it('can be called with stub actions and returns the group', () => {
    const stub = fakeStub();
    const pets = createStandaloneEasyNetworkStubGroup(stub, PetsStubs);

    const result = pets((s) => s.stubGetPet());

    expect(result).toBe(pets);
    expect(stub.stub).toHaveBeenCalledWith('GET', 'pets', expect.any(Function));
  });

  it('is an instance of the group class', () => {
    expect(createStandaloneEasyNetworkStubGroup(fakeStub(), PetsStubs)).toBeInstanceOf(PetsStubs);
  });

  it('accepts the same options again', () => {
    const stub = fakeStub();
    createStandaloneEasyNetworkStubGroup(stub, PetsStubs, { delay: 5 });

    expect(() => createStandaloneEasyNetworkStubGroup(stub, StatusStubs, { delay: 5 })).not.toThrow();
  });

  it('throws when the options differ from those of the shared wrapper', () => {
    const stub = fakeStub();
    createStandaloneEasyNetworkStubGroup(stub, PetsStubs, { delay: 5 });

    expect(() => createStandaloneEasyNetworkStubGroup(stub, StatusStubs, { delay: 10 })).toThrow(/delay.*5.*10/);
  });
});
