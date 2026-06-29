# Unions

```ts
let userId: string | number;
```

## type narrowing

```ts
function safeSquare(val: string | number): number {
  if (typeof val === "string") {
    val = parseInt(val, 10);
  }

  return val * val;
}
```

```ts
type StandardCustomer = {
  plan: "standard";
};

type PremiumCustomer = {
  plan: "premium";
};

type Customer = StandardCustomer | PremiumCustomer;

function subscription(customer: Customer) {
  if (customer.plan === "standard") {
  }
}
```

### Narrowing using in

Built into javascript. Recommended to use discriminated unions as these will not have conflicts

```ts
type TextMessage = {
  content: string;
};

type ImageMessage = {
  caption: string;
};

type Message = TextMessage | ImageMessage;

function displayMessage(message: Message) {
  if ("content" in message) {
  }
}
```

## Literal Types

````ts
function move(direction: 'up' | 'down' | 'left' | 'right') {} ```
````

```ts
type Direction = "up" | "down" | "left" | "right";
```
