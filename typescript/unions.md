# Unions

```js
let userId: string | number;
```

## type narrowing

```js
function safeSquare(val: string | number): number {
  if (typeof val === 'string') {
    val = parseInt(val, 10);
  }

  return val * val;
}
```

## Literal Types

````js
function move(direction: 'up' | 'down' | 'left' | 'right') {} ```
````

```js
type Direction = 'up' | 'down' | 'left' | 'right';
```
