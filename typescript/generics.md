# Generics

```ts
function getFirst<T>(arr: T[]): T | undefined {}

const value = getFirst([1, 2, "test"]);
```

## multiple types

```ts
function pair<A, B>(a: A, b: B) {
  return `${a} and ${b}`;
}

pair(1, "sdf");
```

## Generic Constraints

Extends constrains excepted types

```ts
type HasCost = {
  cost: number;
};

function applyDiscount<T extends HasCost>(vals: T[], discount: number) {} // T must have cost property
```

## Generic types

```ts
type Something<T> = {
  items: Array<T>;
};

const i: Something<string> = { items: ["somethingg"] };
```
