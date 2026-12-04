# 1_EXAM_TASKS – solved web tasks (React + Bootstrap)

[⬅ main playbook](../README.md)

Find the task that looks most like yours and copy its `App.jsx` (+ `App.css`) into `src/` of the exam project.
Each folder has a **README** (task, key checklist, screenshots to take, blocks used).
See one running: `npm run dev` in the repo root → click it in the viewer (or open `?app=<folder>`).

| Folder | Exam | The task in one line | Look here when your task has… |
|---|---|---|---|
| [list_courses_signup__2022-06_task2](list_courses_signup__2022-06_task2/) | 22.06 | array → `<ol>` + count, form logs name + course by number | list from an array, number input, `console.log` output |
| [form_movie_select__2023-06_task3](form_movie_select__2023-06_task3/) | 23.06 | form with select (values 1–4) → `console.log("tytul: …; rodzaj: …")` | `<select>` with values, CSS rule in a **file** |
| [list_gallery_filter_downloads__2025-01_task1](list_gallery_filter_downloads__2025-01_task1/) | 25.01 | photo cards, 3 category switches filter, "Pobierz" +1 | cards from objects, **switches**, filter, **+1 in an object in the array** |
| [form_password_manager__2026-06_task1](form_password_manager__2026-06_task1/) | 26.06 | form, checkbox disables the password, summary below | checkbox → `disabled`, text shown after submit |

"PRACTICE" = a mobile/desktop sheet rewritten in React (no official web task like it yet).
Every app follows the key's rules: **one component**, Bootstrap import, `className` / `htmlFor`, `.map` with `key`. They are checked by `npm test`.

Folder names: `<category>_<topic>__<YYYY-MM>_task<N>` (the sheet's date and task number), the same as in the `C--`, `inf04-desktop` and `inf04-mobile` toolboxes.

## Rules in every web grading key

**Result 3 = 0 points** (the whole web part) if any of these is true:
- the app is not written in React/Angular,
- it uses DOM methods (`document.getElementById`, `querySelector`, …),
- an event is attached as a string, e.g. `onclick="fun()"`, instead of `onClick={fun}`.

**Always checked in the code:**
- **Exactly one component.** Every key says "Aplikacja składa się z jednego komponentu", so put everything in `App`.
- **Bootstrap import:** `import 'bootstrap/dist/css/bootstrap.css';`
- **JSX attributes:** `className`, not `class`; `htmlFor`, not `for`; every tag closed (`<input ... />`, `<img ... />`, `<br />`).
- **Labels:** every input has a `<label htmlFor="x">` tied to `id="x"`. Ids must be meaningful (`imieNazwisko`, `tytul`). `exampleInputEmail1`, `input1` and `x` are not accepted.
- **Form layout:** `<div className="form-group">` + `<input className="form-control">`. Bootstrap 5 ignores `form-group`, but the key looks for it, so write it anyway and add `mb-3` / `m-4` for real spacing.
- **Initial state:** form fields are empty (or exactly as the illustration shows).
- **Arrays:** lists are generated with a loop (`.map`) and must work for any array length. Never hard-code `<li>` elements.
- **Readable code:** one statement per line, spaces around operators, consistent braces, indentation, meaningful Polish/English names. "Dopuszcza się literówki", so small typos in displayed texts are tolerated (2023 key), but copy the texts exactly anyway.

**Deliverables** (folder names change every year, so copy them from the sheet):
```
<numer zdającego>\
    konsola | konsolowa\        konsola.zip + modified source + .exe
    web | webowa\               web.zip (whole project folder) + modified source files copied OUT of the zip
    dokumentacja | testy\       screenshots konsola1.., web1.. + file "egzamin"
```
- After zipping, leave only the archive, the modified source files and the executable (if any) in the subfolder. 2022, 2023 and 2025 state this explicitly.
- **Screenshots:**
  - Show the WHOLE screen with the taskbar visible.
  - Show the running app together with the IDE/terminal ("widoczne jest środowisko").
  - Take one screenshot per interaction.
  - Name them `web1`, `web2`, … (2023 SD also mentions `konsola.jpg` / `web.jpg`).
- **"egzamin" document:**
  - Contents: OS name, IDE names, programming languages (and frameworks/libraries: React, Bootstrap).
  - 2022–2025: an office text-editor document with signed screenshots. 2026: a plain text file.
- **Documentation comment:** in every year it is required in the **console** app only:
  - a function/method header (2022, 2025, 2026) or a class header (2023), with `autor: <numer zdającego>`;
  - the web app has never needed one.

## Patterns across the 4 tasks (what to expect next)

| Pattern | 2022 | 2023 | 2025 | 2026 |
|---|:-:|:-:|:-:|:-:|
| Form with text input + label/htmlFor + form-group/form-control | ✔ | ✔ | | ✔ |
| Number input / select with values / checkbox / switch | number | select | switch | checkbox |
| `onSubmit` + `preventDefault` | ✔ | ✔ | | ✔ |
| Output to `console.log` in an exact format | ✔ | ✔ | | |
| Output rendered on the page from saved state | | | ✔ | ✔ |
| Array → `.map` (list / cards), works for any length | ✔ | | ✔ | |
| Condition on a switch/checkbox (filter, disabled, ternary text) | | | ✔ | ✔ |
| Immutable update of an object in an array (counter +1) | | | ✔ | |
| CSS file rule required (`body{padding:20px}`, img margin/radius) | | ✔ | ✔ | |
| Materials archive with password (images, data, HTML template) | | | ✔ | ✔ |
| Button class | primary | primary | success | primary |

## Sheets, keys and materials

| Exam | Sheet | Key | Materials + archive password |
|---|---|---|---|
| 02-22.06-SG | [SG](list_courses_signup__2022-06_task2/exam_sheet_2022-06_task2_SG.pdf) | [xlsx](list_courses_signup__2022-06_task2/grading_key_2022-06_task2_SG.xlsx) | none |
| 03-23.06-SG (= 01-23.06-SD) | [SG](form_movie_select__2023-06_task3/exam_sheet_2023-06_task3_SG.pdf), [SD](form_movie_select__2023-06_task3/exam_sheet_2023-06_task1_SD.pdf) | [xlsx](form_movie_select__2023-06_task3/grading_key_2023-06_task3_SG.xlsx) | none |
| 01-25.01-SG | [SG](list_gallery_filter_downloads__2025-01_task1/exam_sheet_2025-01_task1_SG.pdf) | [pdf](list_gallery_filter_downloads__2025-01_task1/grading_key_2025-01_task1_SG.pdf) | `dane.txt` · `K@tegorie)` |
| 01-26.06-SG | [SG](form_password_manager__2026-06_task1/exam_sheet_2026-06_task1_SG.pdf) | [pdf](form_password_manager__2026-06_task1/grading_key_2026-06_task1_SG.pdf) | `materialy/` (szablon, znaki) · `*LoGiny&H@sla8` |

Sources: praktycznyegzamin.pl/inf04/praktyka; the 2025–2026 sheets and the keys from github.com/Technikum-TEB-Edukacja-we-Wroclawiu/INF.04-rozwiazania (`_arkusze/`).
