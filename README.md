# Digidex Notes

## Fetching in a component
- A fetch goes in `useEffect`, because the effect runs AFTER the initial render
- The function handed to `useEffect` cannot be `async`. Put a named `async` function inside it
- The result has to go into a useState. useState is what asks for the component re-render

## Images
- Files in `public/` are served from the root. `public/blobmon.png` is `/blobmon.png`
- `next/image` wants the real size of the file. CSS classes decide how big it looks