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
