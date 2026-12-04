# Hooks playbook – useState, useEffect, useRef

[⬅ main playbook](../README.md) · [component catalog](README.md)

Every INF.04 React task needs **useState**, some need **useEffect**, and **useRef** is rare. This page is everything you need to know about the three, with code you can paste into the template's `App.jsx`.

```jsx
import { useState, useEffect, useRef } from 'react';   // import only the ones you use
```

## Which hook? (decide in 5 seconds)

| You need… | Hook | Example |
|---|---|---|
| a value that is **shown on the page** and can change (text in an input, a counter, a list, a checkbox) | `useState` | `const [imie, setImie] = useState('');` |
| to **do something at a moment**: once at start, every time a value changes, every second | `useEffect` | a clock, loading data at start, `console.log` on every change |
| to **remember something WITHOUT redrawing the page**, or to reach an input (focus) | `useRef` | `inputRef.current.focus()`, a timer id |
| a value **calculated from state** (sum, count, filtered list) | **no hook** – just compute it in the function | `const suma = liczby.length;` |

The 3 rules of every hook:
1. Call hooks **only at the top of `App`**: not inside `if`, loops or your own functions.
2. The names always start with `use…`; the state pair is always `[x, setX]`.
3. **Never change state directly** (`imie = 'Jan'`, `lista.push(...)`): always call the setter.

---

## 1. useState – a value on the page that changes

```jsx
const [nazwa, setNazwa] = useState(wartoscPoczatkowa);
```
`nazwa` = the current value (read it in JSX: `{nazwa}`), `setNazwa(nowa)` = change it, and React redraws the page.

### 1a. Text input (controlled)
```jsx
const [imie, setImie] = useState('');
...
<input type="text" className="form-control" id="imie"
       value={imie} onChange={(e) => setImie(e.target.value)} />
```

### 1b. Number input – the value is a STRING, convert it
```jsx
const [ilosc, setIlosc] = useState('');
...
<label htmlFor="ilosc">Ilość:</label>
<input type="number" className="form-control" id="ilosc" value={ilosc} onChange={(e) => setIlosc(e.target.value)} />
...
const liczba = Number(ilosc);          // Number('') = 0, Number('abc') = NaN
```

### 1c. Checkbox / switch – use `checked`, not `value`
```jsx
const [zgoda, setZgoda] = useState(true);   // true = checked at start
...
<input type="checkbox" className="form-check-input" id="zgoda"
       checked={zgoda} onChange={(e) => setZgoda(e.target.checked)} />
```

### 1d. Select and radio buttons – one string
```jsx
const [rodzaj, setRodzaj] = useState('');
const [kolor, setKolor] = useState('niebieski');
...
<label htmlFor="rodzaj">Rodzaj:</label>
<select className="form-control form-select" id="rodzaj" value={rodzaj} onChange={(e) => setRodzaj(e.target.value)}>
  <option value=""></option>
  <option value="1">Komedia</option>
  <option value="2">Obyczajowy</option>
</select>

<input type="radio" className="form-check-input" name="kolor" id="zielony"
       checked={kolor === 'zielony'} onChange={() => setKolor('zielony')} />
<label className="form-check-label" htmlFor="zielony">zielony</label>
```

### 1e. Counter, toggle
```jsx
const [licznik, setLicznik] = useState(0);
function zwieksz() {
  setLicznik(licznik + 1);
}

const [pokaz, setPokaz] = useState(false);
function przelacz() {
  setPokaz(!pokaz);
}
```

### 1f. Arrays in state – always make a NEW array
```jsx
const [notatki, setNotatki] = useState([{ id: 1, tekst: 'Zakupy' }]);
const [nowa, setNowa] = useState('');          // the text field of the form

function dodaj() {
  setNotatki([...notatki, { id: Date.now(), tekst: nowa }]);          // add at the end
}
function usun(id) {
  setNotatki(notatki.filter((notatka) => notatka.id !== id));         // remove one (by id)
}
...
{notatki.map((notatka) => <li key={notatka.id}>{notatka.tekst}</li>)}
```

### 1g. +1 in ONE object of an array (25.01 "Pobierz")
```jsx
const [zdjecia, setZdjecia] = useState(daneZdjec);   // [{ id: 0, downloads: 35, ... }, ...] from dane.txt

function pobierz(id) {
  const nowe = zdjecia.map((zdjecie) => {
    if (zdjecie.id === id) {
      return { ...zdjecie, downloads: zdjecie.downloads + 1 };   // a changed COPY of this one object
    }
    return zdjecie;                                     // the others unchanged
  });
  setZdjecia(nowe);
}
```

### 1h. Show the data AFTER submit (26.06) – a second state, set in the submit function
```jsx
const [login, setLogin] = useState('');          // form fields (inputs as in 1a)
const [haslo, setHaslo] = useState('');
const [podsumowanie, setPodsumowanie] = useState('');

function zatwierdz(e) {
  e.preventDefault();                          // no page reload
  console.log(`${login} ${haslo}`);            // the key checks the exact text
  setPodsumowanie(`${login} ${haslo}`);
}
...
{podsumowanie !== '' && <p>{podsumowanie}</p>}
```

**useState mistakes**
- `setLicznik(licznik + 1)` twice in one function adds only 1. Several updates in a row, or updates inside a timer? Use `setLicznik((poprzedni) => poprzedni + 1)`.
- `console.log(imie)` right after `setImie('Jan')` still shows the OLD value. Log the value you are setting.
- `lista.push(x); setLista(lista)` does not redraw (same array). Use `setLista([...lista, x])`.
- A value calculated from state (sum, count, filtered list) is **not** a state. Compute it in `App`, before `return`.

---

## 2. useEffect – do something at a moment

```jsx
useEffect(() => {
  // what to do
  return () => {
    // (optional) clean-up: runs before the next run and when the component disappears
  };
}, [zaleznosci]);
```

| Second argument | When it runs |
|---|---|
| `[]` | **once**, after the first render (start of the app) |
| `[imie]` | at start **and every time `imie` changes** |
| (missing) | after **every** render. You almost never want this. |

### 2a. Once at start
```jsx
useEffect(() => {
  console.log('Aplikacja uruchomiona');
}, []);
```
Never touch `document` here (`document.title`, `getElementById`…): the keys give **0 points** for DOM methods.

### 2b. Every time a value changes
```jsx
useEffect(() => {
  console.log(`Wybrano: ${rodzaj}`);
}, [rodzaj]);
```

### 2c. Timer every second (clock / countdown) – with clean-up
```jsx
const [sekundy, setSekundy] = useState(0);

useEffect(() => {
  const id = setInterval(() => {
    setSekundy((poprzednie) => poprzednie + 1);   // inside a timer: the functional update (STATE-02)
  }, 1000);
  return () => clearInterval(id);                 // stop it, or you get 2, 3, 4 timers
}, []);
```

### 2d. Message that disappears after 2 s
```jsx
const [komunikat, setKomunikat] = useState('');

useEffect(() => {
  if (komunikat === '') {
    return;
  }
  const id = setTimeout(() => setKomunikat(''), 2000);
  return () => clearTimeout(id);
}, [komunikat]);
```

**useEffect mistakes**
- **Infinite loop**: an effect that sets the state it depends on (`useEffect(() => setX(x + 1), [x])`) never stops. Usually the code belongs in the click function instead.
- **No clean-up for `setInterval`**: timers pile up (in development React runs effects twice to show this).
- Most tasks **don't need useEffect at all**: reacting to a click goes in the click function, and a computed value is computed in `App`.

---

## 3. useRef – remember without redrawing / reach an input

```jsx
const poleRef = useRef(null);
...
<input ref={poleRef} type="text" className="form-control" />
...
poleRef.current.focus();          // put the cursor in the field
poleRef.current.value;            // read the field (uncontrolled input)
```

### 3a. Focus the first field after "Wyczyść"
```jsx
const [imie, setImie] = useState('');
const imieRef = useRef(null);

function wyczysc() {
  setImie('');
  imieRef.current.focus();
}
...
<input ref={imieRef} type="text" className="form-control" value={imie} onChange={(e) => setImie(e.target.value)} />
```

### 3b. A value that must NOT redraw the page (how many times clicked, a timer id)
```jsx
const klikniecia = useRef(0);

function kliknij() {
  klikniecia.current = klikniecia.current + 1;   // changes, but the page is not redrawn
  console.log(klikniecia.current);
}
```

**useRef vs useState**: if the value is **shown on the page**, use `useState`. A ref changes silently and the page will not update.
**useRef vs getElementById**: the keys forbid DOM methods (`document.getElementById`, `querySelector`). `useRef` is the React way to reach an element.

---

## Which exam task uses what

| Task | useState | useEffect | useRef |
|---|---|---|---|
| 22.06 kursy | input values (imię, numer kursu) | – | – |
| 23.06 film | input + select | – | – |
| 25.01 galeria | switches + array of photos (+1 downloads) | – | – |
| 26.06 menedżer haseł | inputs, checkbox → `disabled`, summary after submit | – | – |
| practice dice / quiz / notes | arrays, index of the current question | – | – |
| clock / countdown (not on a sheet yet) | seconds | `setInterval` + clean-up | – |

Components with these patterns: `FORM-*` (useState in forms), `STATE-*` (updating arrays / objects), `EFF-*` (useEffect), `FORM-17` (useRef).
