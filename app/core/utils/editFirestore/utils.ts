export type DeepPaths<T> = T extends object
  ? {
      [K in keyof T]-?: K extends string | number
        ?
            | `${K}`
            | `${K}${DeepPaths<T[K]> extends never
                ? ""
                : `.${DeepPaths<T[K]>}`}`
        : never;
    }[keyof T]
  : never;
