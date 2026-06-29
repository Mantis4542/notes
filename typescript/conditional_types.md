# Conditional Types

Conditional types using ternaries

```ts
type NewType = SomeType extends OtherType ? TrueType : FalseType;
```

## Generic Conditional Types

```ts
type IsString<T> = T extends string ? true : false;
```

## Infer????

```ts
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
```

## Mapped Types???
