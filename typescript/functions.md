# Functions

```ts
function doSomething(x: number, y: number): number | null {}
```

```ts
function returnNothing(): void {}
```

```ts
(x: number, y: number): number => {};
```

```ts
type Add = (a: number, b: number) => number;
```

## Optional Parameters

```ts function greet(name: string, title?: string): {
  if (title) {
    return `Hello, ${title} ${name}`;
  }

  return `Hello, ${name}`;
}
```

## Default Parameters

```ts
function employee(name: string, role = "standard") {}
```

## Rest Parameters

```ts
function doSomething(...something: string[]) {}
```

## Function Overloads

Allows for different return types based on Parameters

```ts
function addUser(name: string): string;
function addUser(name: string, age: number): string;
function addUser(name: string, age?: number) {
  if (age) {
    return `${name} is ${age} years old`;
  }

  return `Hello ${name}`;
}
```
