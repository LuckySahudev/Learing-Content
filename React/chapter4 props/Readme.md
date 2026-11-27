# React Props

## What are Props?

* **Props = Properties**
* Props are used to **pass data from a Parent Component to a Child Component**.
* Props are **read-only**. A child component should not modify them.

---

## Flow

```
Parent Component
        │
        │ props
        ▼
Child Component
```

---

## Passing Props

### Parent Component

```jsx
function App() {

  const name = "Lucky";

  return (
    <Student name={name} />
  );
}
```

---

### Child Component

```jsx
function Student(props) {
  return <h1>{props.name}</h1>;
}
```

Output

```
Lucky
```

---

## Destructuring Props (Recommended)

Instead of

```jsx
function Student(props){
    return <h1>{props.name}</h1>;
}
```

Use

```jsx
function Student({ name }){
    return <h1>{name}</h1>;
}
```

This is the most common React style.

---

# Passing Different Types of Data

## String

```jsx
<Student name="Lucky" />
```

---

## Number

```jsx
<Student age={20} />
```

---

## Boolean

```jsx
<Student isStudent={true} />
```

---

## Object

```jsx
const student = {
    name: "Lucky",
    age: 20
};

<Student data={student} />
```

Child

```jsx
function Student({ data }) {
    return <h1>{data.name}</h1>;
}
```

---

## Array

```jsx
const skills = [
    "React",
    "Node.js",
    "PostgreSQL"
];

<Student skills={skills} />
```

Child

```jsx
skills.map((skill) => (
    <p>{skill}</p>
));
```

---

## Function

Parent

```jsx
function App(){

    function greet(){
        alert("Hello");
    }

    return <Student greet={greet} />;
}
```

Child

```jsx
<button onClick={greet}>
    Click
</button>
```

A parent can pass a function so the child can notify the parent about events.

---

# Passing Props in Your Project

### App.jsx

```jsx
const banners = [
    {
        img: "...",
        mess: "...",
        tag: "Satisfied"
    }
];

<PageContent banners={banners} />
```

---

### PageContent.jsx

```jsx
function PageContent({ banners }) {

    return (
        <>
            {banners.map((ele, idx) => (
                <Card
                    key={idx}
                    poster={ele}
                    idx={idx}
                />
            ))}
        </>
    );
}
```

---

### Card.jsx

```jsx
function Card({ poster, idx }) {

    return (
        <>
            <img src={poster.img} alt="" />
            <h2>{poster.tag}</h2>
            <p>{poster.mess}</p>
        </>
    );
}
```

---

# Important Rule

Whenever you use JavaScript inside JSX, wrap it in **{}**.

Correct

```jsx
<div>
    {banners.map((ele) => (
        <Card poster={ele} />
    ))}
</div>
```

Wrong

```jsx
<div>
    banners.map(...)
</div>
```

---

# key Prop

Whenever you render a list using `map()`, React requires a `key`.

```jsx
<Card
    key={idx}
    poster={ele}
/>
```

The `key` helps React efficiently identify and update list items.

---

# Props vs State

| Props                  | State                        |
| ---------------------- | ---------------------------- |
| Passed from Parent     | Managed inside the component |
| Read-only              | Can be updated               |
| Used for communication | Used to store changing data  |

---

# Remember

* Props = Parent ➜ Child
* Props are Read-only
* Use Destructuring (`{ name }`)
* Use `{}` for JavaScript inside JSX
* Use `map()` to render arrays
* Always add `key` when rendering lists
* Pass strings, numbers, booleans, arrays, objects, or functions as props
