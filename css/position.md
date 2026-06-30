# Position

- static - default
- absolute - relative to closest parent that has position relative using top, left, right, down. If no parent has position relative, it is relative to the browser window
- relative - always relative to parent
- fixed - fixed regardless of scroll
- sticky - normal flow until reaches defined position, then becomes fixed

```css
.absolute {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1; /* layer position */
}
```
