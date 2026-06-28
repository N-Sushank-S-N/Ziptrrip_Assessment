# Question 4 - CSS Selectors

## Given HTML

```html
01 <div id="container">
02     <div class="box"></div>

04     <div class="box2"></div>
05     <div>
06         <div class="box"></div>
07     </div>
08 </div>

10 <div class="box"></div>
```

---

## 1. .box

### Selected Lines
- 2
- 6
- 10

### Why it selects these lines
The `.box` selector selects every element whose class is `box`.

### Why it doesn't select others
- Line 4 has class `box2`.
- Line 5 has no class.
- Line 1 has an id but no class `box`.

---

## 2. div .box

### Selected Lines
- 2
- 6
- 10

### Why it selects these lines
This selector selects any element with class `box` that is inside a `div`.

- Line 2 is inside the container div.
- Line 6 is inside another div.
- Line 10 is also a div with class `box`.

### Why it doesn't select others
- Line 4 has class `box2`.
- Line 5 has no class.

---

## 3. div.box

### Selected Lines
- 2
- 6
- 10

### Why it selects these lines
This selector selects all `<div>` elements that have the class `box`.

### Why it doesn't select others
- Line 4 is a div but its class is `box2`.
- Line 5 has no class.

---

## 4. [class]

### Selected Lines
- 2
- 4
- 6
- 10

### Why it selects these lines
The `[class]` attribute selector selects every element that has a class attribute.

### Why it doesn't select others
- Line 1 has an id only.
- Line 5 has no class.

---

## 5. #container .box

### Selected Lines
- 2
- 6

### Why it selects these lines
This selector selects every `.box` element that is inside the element whose id is `container`.

### Why it doesn't select others
- Line 10 is outside the container.
- Line 4 has class `box2`.

---

## 6. #container > .box

### Selected Lines
- 2

### Why it selects these lines
The `>` symbol selects only direct children.

Line 2 is a direct child of `#container`.

### Why it doesn't select others
- Line 6 is inside another div, so it is a grandchild, not a direct child.
- Line 10 is outside the container.