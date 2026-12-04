# How the code in this toolbox is written

[⬅ main playbook](README.md)

Every exam solution, practice app and component uses the same **plain exam style**: only what the INF.04 keys check and what you can retype from memory. If something here looks unfamiliar, it shouldn't be in the toolbox.

## 1. The shape of App.jsx

```jsx
import { useState } from 'react';                 // only the hooks you use
import 'bootstrap/dist/css/bootstrap.css';        // the key checks this line
import './App.css';                               // only when the sheet wants a rule in a CSS file

function App() {
  // 1. state (useState lines)
  // 2. functions (one per action)
  // 3. values calculated from state
  return (
    <div className="container">
      {/* JSX */}
    </div>
  );
}

export default App;
```

**One component.** Every key says "Aplikacja składa się z jednego komponentu", so everything lives in `App`. Extra components (`COMP-…`) only when a sheet asks for them.

## 2. State

```jsx
const [imie, setImie] = useState('');          // yes: one useState per field
const [dane, setDane] = useState({ imie: '' }); // no: one object for the whole form
```

- The pair is always `[x, setX]`.
- Never change state directly. `lista.push(x)`, `obiekt.pole = 1` and `tab[i]++` do not redraw the page.
- A value calculated from state (a sum, a count, a filtered list) is a normal `const` before `return`, not a state.

## 3. Inputs (controlled)

```jsx
<input type="text" className="form-control" id="imie" value={imie} onChange={(e) => setImie(e.target.value)} />
<input type="checkbox" className="form-check-input" id="zgoda" checked={zgoda} onChange={(e) => setZgoda(e.target.checked)} />
```

- An input's value is always a **string**. Convert it with `Number(x)`, not `parseInt`.
- A checkbox uses `checked` + `e.target.checked`, not `value`.

## 4. Events: a named function for every action

```jsx
function zapisz(e) {
  e.preventDefault();                  // a form: no page reload
  console.log(`${login} ${haslo}`);
}
...
<form onSubmit={zapisz}>
<button type="button" className="btn btn-primary" onClick={losuj}>Losuj</button>
<button type="button" onClick={() => pobierz(zdjecie.id)}>Pobierz</button>   // an arrow only to pass an argument
```

The only arrows written inside JSX are `onChange={(e) => setX(…)}` and `() => funkcja(argument)`.

## 5. Conditions

| You need… | Write |
|---|---|
| several cases | `if / else if / else` **before** `return`, into a variable (`let klasa = …`) |
| show something or nothing | `{komunikat !== '' && <p>{komunikat}</p>}` |
| text A or text B | `{zalogowany ? 'Wyloguj' : 'Zaloguj'}`: the only ternary, never nested |
| skip some elements of a list | a function with `if` + `return null`, called in `.map` (LIST-06) |

## 6. Arrays

```jsx
{kursy.map((kurs) => <li key={kurs}>{kurs}</li>)}                    // every list comes from .map, with key
setNotatki([...notatki, { id: Date.now(), tekst: nowa }]);          // add: a NEW array
setNotatki(notatki.filter((notatka) => notatka.id !== id));         // remove
const nowe = zdjecia.map((zdjecie) => {                             // change one object
  if (zdjecie.id === id) {
    return { ...zdjecie, downloads: zdjecie.downloads + 1 };
  }
  return zdjecie;
});
```

| Instead of | Write |
|---|---|
| `reduce`, `some`, `every`, `Array.from` | a `for` loop |
| regular expressions | a loop over the characters (JS-11) |
| `<li>` written by hand | `.map` (the key checks that the list works for any array length) |

## 7. Loops

```jsx
for (const cena of ceny) { … }                    // only the elements are needed
for (let i = 0; i < ceny.length; i++) { … }       // the index is needed too
```

`push` is fine on a **local** array that is not state.

## 8. Text

- Text with variables: a template literal, `` `tytul: ${tytul}; rodzaj: ${rodzaj}` ``.
- Several values in one line: `lista.join(', ')`.
- Numbers with decimals: `x.toFixed(2)`.

## 9. JSX rules (the key checks every one)

- `className`, not `class`; `htmlFor`, not `for`.
- Every tag is closed: `<input … />`, `<img … />`, `<br />`.
- `<div className="form-group">` + `<label htmlFor="x">` + `<input id="x" className="form-control">`, with a meaningful id (`tytul`, not `input1`).
- Images go in `public/assets` and use `src="/assets/obraz1.jpg"`.
- **No DOM methods** (`document.getElementById`, `querySelector`, `addEventListener`, `document.title`) and no string handlers (`onclick="f()"`): either one gives **0 points** for the whole web part.

## 10. Formatting and names

- 2 spaces, semicolons, `'single quotes'` in JS, `"double quotes"` in JSX attributes.
- Polish names written in full: `zapisanyAdres`, `pobierz`, `czyGenerowac`; the map variable is the singular of the array (`kursy.map((kurs) => …)`).
- `const` by default, `let` only when the value changes, never `var`. `===`, never `==`.
- Not used at all: class components, `useReducer`, `useContext`, custom hooks, TypeScript, libraries other than Bootstrap.
