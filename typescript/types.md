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

```js
if (typeof i === "string") {
  i.toUpperCase();
}
```

- `never` can have no value

```js
type User = 'standard' | 'admin' | 'superuser';

function login(user: User) {
  switch (user) {
    case 'standard':
      return true;
    case: 'admin':
      return true;
    default:
      // Type sueradmin is not assignable to type 'never'
      const _unreachable: never = user;
      throw 'wrong user type'
  }
}

```

# Function Type
