# Primitive Types

- string
- number
- bigint
- boolean
- symbol
- undefined
- null

# Special types

- any
- unknown
- never
- void

# any vs unknown vs never

- `any` disables type checking
- `unknown` requires type narrowing

```ts
if (typeof i === "string") {
  i.toUpperCase();
}
```

- `never` can have no value

```ts
type User = 'standard' | 'admin' | 'superuser';

function login(user: User) {
  switch (user) {
    case 'standard':
      return true;
    case: 'admin': return true;
    default:
      // Type sueradmin is not assignable to type 'never'
      const _unreachable: never = user;
      throw 'wrong user type'
  }
}

```

## Intersections of types

```ts
type Employee = {
  name: string;
};

type Manager = {
  title: string;
};

type User = Emplyee & Manager;
```

## Intersections

```ts
type Dog = {};
type Cat = {};
type Animal = Cat | Dog;
```

## Creating types from types

https://www.typescriptlang.org/docs/handbook/2/types-from-types.html
