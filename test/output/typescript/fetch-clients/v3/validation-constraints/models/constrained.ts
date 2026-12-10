import type { Child } from './child';

export type Constrained = {
    name: string;
    nickname?: string;
    motto?: string;
    mail?: string;
    code?: string;
    count?: number;
    big?: number;
    ratio?: number;
    tags?: (string)[];
    child?: Child;
    children?: (Child)[];
    grid?: ((Child)[])[];
    byKey?: {
      [key: string]: Child;
    };
    'odd {name}'?: Child;
    optionalChild?: (Child) | (null);
  };
