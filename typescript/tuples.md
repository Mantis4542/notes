# Tuples

A tuple is an array where each position has a specific, known type

```ts
const nameAndAge: [string, number] = ["chris", 37];
const nameAndAge: readonly [string, number] = ["chris", 37];
// add label tuple
const nameAndAge: [name: string, age: number] = ["chris", 37];
// optional property
const nameAndPossibleAge: [name: string, age?: number] = ["chris"];
```
