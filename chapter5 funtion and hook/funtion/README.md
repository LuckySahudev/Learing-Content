## Hooks ##

useState – state ko manage karne ke liye.

useEffect – side effects handle karne ke liye
(jaise API call, DOM manipulation, event listener).

useContext – global state ko consume karne ke liye
without prop drilling.

useReducer – complex state management ke liye
(Redux jaisa chhota version).

useRef – mutable values hold karne ke liye jo re-render trigger na karein,
ya DOM access karne ke liye.

useMemo & useCallback – optimization ke liye,
unnecessary re-renders avoid karne ke liye.

## What is Event Handling?

Event Handling is used to perform an action when a user interacts with a component.

Examples:

* Button Click
* Double Click
* Mouse Enter
* Input Change
* Form Submit

---

# Syntax

```jsx
<Element eventName={functionName} />
```

Example

```jsx
<button onClick={handleClick}>
    Click Me
</button>
```

---

# onClick

```jsx
const handleClick = () => {
    console.log("Button Clicked");
};

<button onClick={handleClick}>
    Click Me
</button>
```

Runs when the button is clicked.

---

# onDoubleClick

```jsx
const handleDoubleClick = () => {
    console.log("Double Clicked");
};

<button onDoubleClick={handleDoubleClick}>
    Click Me
</button>
```

Runs when the button is double-clicked.

---

# onMouseEnter

```jsx
const handleMouseEnter = () => {
    console.log("Mouse Entered");
};

<button onMouseEnter={handleMouseEnter}>
    Hover Me
</button>
```

Runs when the mouse enters the element.

---

# onChange

Used with input fields.

```jsx
const handleChange = (e) => {
    console.log(e.target.value);
};

<input
    type="text"
    onChange={handleChange}
/>
```

Every time the user types,

```text
Hello
H
He
Hel
Hell
Hello
```

is printed one character at a time.

---

# Event Object (e)

React automatically passes an event object.

```jsx
const handleChange = (e) => {
    console.log(e);
};
```

Useful properties:

```jsx
e.target
e.target.value
e.target.name
e.target.id
```

Example

```jsx
const handleChange = (e) => {
    console.log(e.target.value);
};
```

---

# Passing Functions

## Correct

```jsx
<button onClick={handleClick}>
```

Meaning:

> Call `handleClick` when the button is clicked.

---

## Wrong

```jsx
<button onClick={handleClick()}>
```

Meaning:

> Call the function immediately while rendering.

---

# Passing Arguments

Wrong

```jsx
<button onClick={handleClick(id)}>
```

Correct

```jsx
<button onClick={() => handleClick(id)}>
```

Arrow functions are used when you need to pass your own arguments.

---

# Event Types

| Event         | Purpose              |
| ------------- | -------------------- |
| onClick       | Single click         |
| onDoubleClick | Double click         |
| onMouseEnter  | Mouse enters element |
| onMouseLeave  | Mouse leaves element |
| onChange      | Input value changes  |
| onSubmit      | Form submission      |
| onKeyDown     | Key is pressed       |
| onKeyUp       | Key is released      |
| onFocus       | Input gets focus     |
| onBlur        | Input loses focus    |

---

# Example

```jsx
function App() {

    const singleClick = () => {
        console.log("Button Clicked");
    };

    const doubleClick = () => {
        console.log("Button Double Clicked");
    };

    const mouseEnter = () => {
        console.log("Mouse Entered");
    };

    const changing = (e) => {
        console.log(e.target.value);
    };

    return (
        <>
            <input
                type="text"
                onChange={changing}
            />

            <button
                onClick={singleClick}
                onDoubleClick={doubleClick}
                onMouseEnter={mouseEnter}
            >
                Click Me
            </button>
        </>
    );
}
```

---

# Remember

✔ Event names use **camelCase**

```jsx
onClick
onChange
onMouseEnter
```

❌ Wrong

```jsx
onclick
onchange
```

---

# Interview Points

* React uses **camelCase** event names.
* Pass a function reference, **not** a function call.
* React automatically provides the event object (`e`).
* Use `e.target.value` to get the value from an input.
* Use an arrow function only when you need to pass custom arguments.

---

# Quick Revision

```text
onClick        → Button Click
onDoubleClick  → Double Click
onMouseEnter   → Mouse Hover
onChange       → Input Change

Correct  → onClick={handleClick}
Wrong    → onClick={handleClick()}

Input Value → e.target.value
```


###