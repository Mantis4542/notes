## Event Loop

Javascript is single threaded but non blocking due to the event loop (Asynchronous but not multithreaded). It can only execute one instruction at a time but it can continue processing other stuff while its waiting for something external (like a network request) to complete.

I/O bound:

- network request
- file system operations
- timers
- database queries

If CPU bound (heavy calculations) it can only run one at a time

Python example print > wait > print > wait > print

```python
print("start")
time.sleep(2)
print("middle")
time.sleep(2)
print("end")
time.sleep(2)
```

JS example print > print > wait > print

```js
console.log('start');
setTimout(() => {
  console.log('end')
}, 4000);
console.log('middle')

if their are frames on the callstack, the event loop will process these first. Once empty it will check the task queue and add them to the callstack

### callstack
function calls get added to stack and leave the stack once returned. If a function calls a function, the original function will be the last to leave the stack

### task queue
last in first out. Asynchronous tasks are added to the task queue (setTimout, DOM events)

### micro task queue
Get added the the micro task queue and gets priority over the task queue (promises, await)
```

## Scope ??

## Nullish Coalescing

Set default value if null or undefined, otherwise return the value

```js
let myName = null;

console.log(myName ?? "Anonymous");
```

## Function Hoisting

Can call function before declaring

## Immediate Invocatior

Can immediately invoke a function after defining it

```js
(function() {
  ...
})();
```

Returning value

```js
const result = (function (a, b) {
  return a + b;
})(1, 2);
```

## this

## Gaps

Javascript is pass by value. ADD TO JAVASCRIPT NOTES!!!!!!

```ts
function add(a: number, b: number) {
  return a + b;
}

let a = 1;
let b = 2;
let total = add(a, b);
console.log(total); // 3

a = 3;
b = 4;

console.log(total); // still 3
```

If you want add() to have current values of a and b, use functions instead

```ts
function add(getA: () => number, getB: () => number) {
  return () => getA() + getB();
}

let a = 1;
let b = 2;

let total = add(
  () => a,
  () => b,
);
console.log(total()); // 3

a = 3;
b = 4;
console.log(total()); // 7
```

Signals
PROXIES

A. Values, references, mutation, and copying

You should be very clear on:

primitive vs object values
reference identity vs structural equality
mutation vs creating a new object/array
shallow copy vs deep copy

what spread actually does:

const b = { ...a } // shallow only
Why this matters in frameworks

This is central to:

React state updates
memoization
dependency arrays
avoiding accidental shared state
debugging “why did this rerender?” / “why didn’t this update?”
You should be comfortable answering:
Why does mutating nested state often cause bugs?
Why can two objects with the same contents still not be equal?
Why does arr.sort() sometimes create weird state bugs?
When does copying with ... not protect you?
B. Closures

This is one of the most important JS topics for frontend work.

You should understand:

a function keeps access to variables from the scope where it was created
closures over changing values
stale closures
closures in loops / callbacks / event handlers
how closures interact with timers, async code, and subscriptions
Why this matters

This shows up constantly in:

React hooks
event handlers
debouncing/throttling
async state updates
custom hooks / composables / stores
Example of the kind of bug you should understand
function createCounter() {
let count = 0
return () => ++count
}

and in React-like situations:

why a callback “sees” an old value
why dependency arrays matter
why useRef sometimes fixes a stale closure issue

If I had to pick one area that separates “framework user” from “strong JS frontend engineer”, closures are near the top.

C. this — but only the parts that still matter

You do not need to obsess over every weird this edge case from 2012.

You do need to know:

how this is set for regular functions
that arrow functions do not have their own this
what happens when passing methods as callbacks
bind, call, apply at a practical level
why class methods sometimes lose context unless handled correctly
Why it matters

Less than closures, but still relevant for:

class-based code you may encounter
library APIs
event-driven code
older codebases / utility functions
D. The event loop: microtasks vs macrotasks

This is extremely relevant and often under-learned.

You should understand:

JS is single-threaded (from your code’s perspective)
call stack
task queue / macrotasks (setTimeout, DOM events)
microtasks (Promise.then, await continuation, queueMicrotask)
rendering happens between chunks of work
why async timing can feel surprising
You should know the ordering of code like:
console.log('a')

setTimeout(() => console.log('timeout'))

Promise.resolve().then(() => console.log('promise'))

console.log('b')
Why this matters in frontend

This affects:

state update timing
rendering behavior
race conditions
loading states
promise chains
“why did this run before that?”
test flakiness

If you’re missing this, you can still build apps — but debugging async UI bugs is much harder.

E. Promises and async/await beyond the syntax

A lot of people know async/await syntax but not the model.

You should understand:

what a Promise actually represents
resolved vs fulfilled vs rejected (at a practical level)
that await does not block the thread
sequential vs parallel async work
Promise.all, Promise.allSettled, Promise.race, Promise.any
error propagation in async code
cancellation patterns / aborting requests
You should be able to reason about:
const a = await fetchA()
const b = await fetchB()

vs

const [a, b] = await Promise.all([fetchA(), fetchB()])
Why this matters

This is daily frontend work:

data fetching
loading/error states
race conditions
route changes
stale requests
request cancellation with AbortController
F. Destructuring, spread, rest — including edge cases

You probably already use these, but make sure you understand them, not just syntax.

Know:

object/array destructuring
default values
renaming
rest properties
spread behavior on arrays/objects
what happens with missing fields / undefined

Important because these are everywhere in modern frontend code.

G. Equality and truthiness rules

You don’t need to memorize every coercion edge case, but you should be solid on:

=== vs == (in practice: mostly use ===)
falsy values
null vs undefined
|| vs ??
optional chaining ?.
Why this matters

This is a common source of subtle UI bugs:

value || defaultValue

vs

value ?? defaultValue

Those are not the same if 0, false, or '' are valid values.

H. Arrays and objects: know the methods you actually need

You should know the behavior of:

Arrays
map
filter
find
some
every
reduce
flatMap
slice
splice
sort
toSorted, toSpliced, with (modern immutable-friendly methods)
forEach and when not to use it
Objects
Object.keys
Object.values
Object.entries
Object.fromEntries
hasOwn
merging patterns
Sets/Maps

These matter more than many frontend devs think:

Set for deduping / membership
Map for lookup tables / caches
when they’re better than arrays/objects
I. Prototypes and classes — enough to understand the model

You do not need to become a prototype wizard.

You should understand:

JS objects inherit via prototypes
class is syntax over prototype-based behavior
instance methods live on the prototype
own properties vs inherited properties
why Array.prototype.map works the way it does conceptually
Why it matters

Mostly for:

reading library code
understanding built-ins
debugging odd behavior
not being confused by class internals

This is medium priority, not top priority.

J. Modules

Very important for modern frontend.

Know:

ESM import/export syntax
default vs named exports
live bindings
module evaluation happens once
circular dependency problems
dynamic import / code splitting
difference between ESM and CommonJS at a conceptual level
Why this matters

This directly affects:

frontend build systems
lazy loading
organization of shared code
weird initialization bugs 2) Browser/runtime knowledge that matters for frontend

This is where “vanilla JS” overlaps with “actual frontend engineering”.

A. DOM events and event propagation

You should know:

event bubbling
capturing
target vs currentTarget
preventDefault
stopPropagation
event delegation
Why it matters

Even in React/Vue/Svelte, understanding browser event behavior helps with:

forms
dropdowns/modals
outside click handlers
keyboard interactions
custom event systems
debugging event weirdness
B. The DOM / browser APIs at a practical level

You do not need to become a jQuery-era DOM expert, but you should know the browser APIs your framework sits on top of:

addEventListener / cleanup
querySelector
classList
dataset
FormData
URL and URLSearchParams
localStorage / sessionStorage
history / navigation concepts
fetch
AbortController
IntersectionObserver
ResizeObserver
MutationObserver (less common, but worth knowing it exists)
requestAnimationFrame

These are extremely relevant in modern frontend apps.

C. Browser rendering basics

You don’t need to be a rendering-engine expert, but know:

JS can trigger style/layout/paint work indirectly
DOM reads/writes can affect performance
layout thrashing exists
requestAnimationFrame is for visual updates
long JS tasks block interactivity

This matters for:

scroll performance
animations
measuring elements
virtualized lists
“the UI feels janky”
D. Fetch lifecycle + cancellation + race conditions

This deserves its own section because it’s such a common frontend issue.

You should know:

how fetch works
response.ok
parsing JSON
request cancellation with AbortController
race conditions when multiple requests overlap
stale response problems after route/filter changes

This is very relevant to React Query, Vue Query, loaders, and custom data fetching logic.

3. JavaScript patterns that matter specifically in TypeScript + frameworks

This is where vanilla JS understanding improves your TS/framework code quality.

A. Immutability patterns

Understand how to update nested data safely and predictably.

Examples:

replacing array items immutably
merging nested objects
avoiding accidental mutation
knowing when libraries like Immer are helping vs hiding understanding
B. Functional patterns you’ll actually use

Not FP as a religion — just useful patterns:

pure functions
mapping/filtering/transforming data
separating transformation from side effects
composing small utilities
using predicates / mappers / reducers cleanly

This makes state derivation, selectors, computed values, and utility code much better.

C. State derivation vs stored state

This is partly framework architecture, partly JS discipline.

You want to be able to distinguish:

state you truly need to store
values you can derive from other values

This reduces bugs and stale state problems.

D. Serialization boundaries

Very relevant for frontend apps:

what survives JSON.stringify
dates are not dates anymore after JSON
functions/class instances don’t serialize
Map, Set, undefined have gotchas
what can be stored in localStorage or sent over the network

This matters in:

API data
caching
persistence
SSR hydration boundaries
state syncing 4) What matters less than people think

If your goal is modern frontend + TS, I would not make these top priority unless you’re interested or your job needs them.

Lower-priority vanilla JS areas
A. Manual DOM-heavy coding

You don’t need to spend weeks practicing:

creating every UI element with document.createElement
large apps with no framework
old jQuery patterns

Useful to understand basics, but not a high-ROI study area.

B. Deep prototype metaprogramming

You should understand prototypes conceptually, but you do not need to become fluent in:

complex prototype chain manipulation
Object.create wizardry
obscure descriptor edge cases

Unless you’re writing libraries/framework internals.

C. Old pre-ES6 patterns

Know what they are when you see them, but don’t center your learning around:

IIFEs
callback pyramids
var-heavy legacy patterns
manual inheritance hacks
My recommended priority order for you

If I were filling “framework dev with vanilla JS gaps”, I’d do it in this order:

Tier 1 — highest priority
Closures
Async JS + event loop + microtasks/macrotasks
Mutation, references, shallow vs deep copy
Promises / async-await / parallelism / cancellation
Modules (ESM, circular deps, dynamic import)
null/undefined, || vs ??, optional chaining
Array/object methods at a strong practical level

If you master just those, your JS foundation becomes much stronger immediately.

Tier 2 — very relevant frontend/browser knowledge
DOM events: bubbling/capturing/target/currentTarget
Fetch + AbortController + race conditions
Browser APIs: URL, FormData, localStorage, observers
Rendering basics + requestAnimationFrame
Tier 3 — useful but not urgent
this, bind/call/apply
Prototypes/classes under the hood
Property descriptors, iterators/generators, symbols
Good to know, but not first.
A focused “learn vanilla JS for frontend frameworks” syllabus

If you want a practical study plan, I’d structure it like this:

Module 1 — JS runtime mental model

Learn:

execution context / scope
closures
call stack
event loop
microtasks vs macrotasks
promises and async/await

Practice by explaining:

stale closure bugs
ordering of logs with promises/timeouts
why await inside a loop may be slow
why Promise.all changes behavior
Module 2 — Data, identity, and mutation

Learn:

primitives vs objects
reference identity
shallow copy / deep copy
array/object mutation methods
immutable update patterns

Practice by:

fixing nested state updates
writing immutable transforms
spotting accidental mutation bugs
Module 3 — Modern JS language features used daily

Learn:

destructuring
rest/spread
optional chaining
nullish coalescing
array methods
object helpers
Set/Map

Practice by:

transforming API responses
writing selectors / derived data functions
normalizing data into lookup structures
Module 4 — Browser-side frontend JS

Learn:

event propagation
fetch
AbortController
URLSearchParams
FormData
localStorage/sessionStorage
IntersectionObserver / ResizeObserver
requestAnimationFrame

Practice by:

building a search input with debounced fetch + cancellation
infinite scroll with IntersectionObserver
form submission with FormData
syncing filters to query params
Module 5 — Modules and architecture

Learn:

ESM
default vs named exports
circular dependencies
lazy loading / dynamic import
side effects at module scope

Practice by:

reorganizing a small app into modules
creating a lazy-loaded route/module
debugging a circular import
Concrete signs you actually have a JS gap

Here are the red flags I’d use. If several of these feel shaky, that’s where to study:

You use useEffect / watchers / reactive callbacks but don’t feel fully confident why stale values happen
You know async/await syntax but not when to use Promise.all
You sometimes mutate arrays/objects by accident in state logic
|| vs ?? still feels fuzzy in real code
You’re not fully sure when a function “captures” a variable
event bubbling/capturing still feels magical
you don’t know how to cancel in-flight requests cleanly
module initialization / circular import bugs are confusing
you can use map/filter/reduce, but complex transformations still feel awkward
The shortest version: what you should learn

If you want the compact answer, learn these really well:

Must know
Closures
Scope
Mutation vs immutability
Reference identity
Promises + async/await
Event loop / microtasks
ES modules
DOM events
fetch + AbortController
null/undefined, ??, optional chaining
array/object/Map/Set manipulation
Nice to know
this
prototypes/classes internals
iterators/generators
property descriptors / symbols
What I’d do in your position

Since you already know React/Vue/Svelte + TS, I would not do a generic “complete JavaScript course”.

I would do a targeted gap-closing pass:

Spend most of your time on:
Closures + stale callback issues
Event loop + async timing
Mutation / copying / identity
Fetch cancellation + race conditions
ES modules + lazy loading + circular deps
DOM events + browser APIs

That will give you the highest payoff for modern frontend work.
