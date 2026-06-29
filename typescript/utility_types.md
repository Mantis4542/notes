# Utility Types

- Awaited<Type> - `type A = Awaited<Promise<string>>`
- Partial<Type> - All optional
- Required<Type> - All required
- Readonly<Type> - All readonly
- Record<Keys, Type>

```ts
type CatName = "monty" | "winston";

type CatInfo = {
  age: number;
};

type Cat = Record<CatName, CatInfo>;

const cat: Cat = { monty: { age: 10 }, winston: { age: 7 } };
```

- Pick<type, keys> - pick set of property keys
- Omit<type, keys> - omit set of property keys
- Exclude<UnionType, ExcludedMembers> -
- Extract<Type, Union>
- NonNullable<Type>
- Parameters<Type>
- ConstrcutorParameters<Type>
- ReturnType<Type>
- InstanceType<Type>
- NoInfer<Type>
- ThisParameter<Type>
- OmitThisParameter<Type>
- ThisType<Type>
