# Functions

```js
function doSomething(x: number, y: number): number | null {

}
```

```js
function returnNothing(): void {}

```

```js
(x: number, y: number): number => {}
```

```js

type Add = (a: number, b: number ) => number;
```

## Optional Parameters

```js function greet(name: string, title?: string): {
  if (title) {
    return `Hello, ${title} ${name}`;
  }

  return `Hello, ${name}`;
}
```

## Default Parameters

```js
function employee(name: string, role = 'standard') {

}
```

## Rest Parameters

```js
function doSomething(...something: string[]) {}
```
