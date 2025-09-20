type Prettify<T> = {
  [K in keyof T]: T[K];
};

type test = Prettify<typeof import('./data.ts').default>

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EMAIL: string;
      PASS: string;
    }
  }
}

export { }