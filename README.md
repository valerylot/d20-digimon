# Digidex Notes

## Fetching in a component
- A fetch goes in `useEffect`, because the effect runs AFTER the initial render
- The function handed to `useEffect` cannot be `async`. Put a named `async` function inside it
- The result has to go into a useState. useState is what asks for the component re-render

## Images
- Files in `public/` are served from the root. `public/blobmon.png` is `/blobmon.png`
- `next/image` wants the real size of the file. CSS classes decide how big it looks

## Props
- PROPS are the values a component is handedd by whoever used it. Short for properties
- A component is a function. Props are its parameters
- They arrive as an object, so `props.name`
- Written like HTML attributes: `<DigimonCard name={digimon.name} level={digimon.level} />`

## One-way data flow
- Data goes down, parent to child, and only down

## Deconstruction
- `({ name, level }: DigimonCardProps)` pulls named values, out of the object
- The braces are a list of names to pull out
- The names have to match existing properties exactly

## Composition 
- Building a page out of smaller components

## Controlled Components
- Controlled component: the input does not keep its own value. The useState does
- `value={search}` is what the input shows. `onChange` is how the input knows to update

## Ternary
- `condition ? true result : false result` it's an `if` and `else` as one line
- A ternary fits inside the JSX markup. An if else statement does not