# Objects

## Object Literal Types

```js
type Person = {
  name: string;
  age: number;
}

function addPerson(person: Person) {}

function addPersion(person: { name: string, age: number })
```

## Optional Properties

```js
type Person = {
  name: string;
  age?: number;
}
```

## Empty Object Types

Make sure you give empty objects a type. Every item in js have are of type object

```js
type User = { name: string; }
let user: User = {}
```

## Discriminated Unions

```js
type MultipleChoiceLesson = {
  kind: 'multiple-choice'; // discriminant property
question: string;
}

type CodingLesson = {
  kind: 'coding';
  solution: string;
}

type Lesson = MultipleChoiceLesson | CodingLesson;
```

## Maps

## Sets

## Dynamic Keys

```js
type MyRecord = {
  [key: string]: number;
}

// Same as above
type MyRecord = Record<string, number>;

const A: MyRecord = {
  something: 123,
}
```

## Dynamic Default Properties

Allows additional optional data to be passed. Must include all property types

```js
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
