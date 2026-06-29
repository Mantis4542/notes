# Objects

## Object Literal Types

```ts
type Person = {
  name: string;
  age: number;
};

function addPerson(person: Person) {}

function addPersion(person: { name: string; age: number });
```

## Optional Properties

```ts
type Person = {
  name: string;
  age?: number;
};
```

## Empty Object Types

Make sure you give empty objects a type. Every item in js have are of type object

```ts
type User = { name: string };
let user: User = {};
```

## Discriminated Unions

```ts
type MultipleChoiceLesson = {
  kind: "multiple-choice"; // discriminant property
  question: string;
};

type CodingLesson = {
  kind: "coding";
  solution: string;
};

type Lesson = MultipleChoiceLesson | CodingLesson;
```

## Maps

## Sets

## Dynamic Keys

```ts
type MyRecord = {
  [key: string]: number;
};

// Same as above
type MyRecord = Record<string, number>;

const A: MyRecord = {
  something: 123,
};
```

## Index Signatures

Allows additional optional data to be passed. Must include all property types

```ts
type FormDataType = {
  [key: string]: string | number;
  name: string;
  age: number;
};

const user: FormDataType = {
  age: 34,
  name: "chris",
  something: "somevalue",
};
```

## Readonly modifiers

```ts
type User = {
  readonly name: string;
};
```

## As Const

Immutable array

```ts
const directions = ["up" | "down" | "left" | "right"];

const Status = {
  Get: "GET",
  Create: "CREATE",
  Update: "PUT",
  Remove: "DELETE",
} as const;
```

## Satisfies

Satisfies but does not change type

```ts
type A = { name: string };
const a: A = { name: "chris" } as const; // loses as const due to a becoming type 'A'
const a = { name: "chris " } as const satisfies A; // satisfies 'A' but still type 'a'
```
