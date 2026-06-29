let x = 1;
let y = 2;

function addSomething(x: () => number, y: () => number) {
  return () => x() + y();
}

const total = addSomething(
  () => x,
  () => y,
);

console.log(total());

x = 2;

console.log(total());
