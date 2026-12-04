// ======================================================================
// 03 STATE UPDATES - counters, toggles, objects and arrays in state.
// Key rule: NEVER modify state directly (tab[i]++, obj.x = 1, push).
// Always build a NEW array/object and pass it to setX(...).
// ======================================================================
import { useState } from 'react';

//@ STATE-01 | counter + / - / reset | useState
export function StanLicznik() {
  const [licznik, setLicznik] = useState(0);

  function zwieksz() {
    setLicznik(licznik + 1);
  }

  function zmniejsz() {
    setLicznik(licznik - 1);
  }

  function zeruj() {
    setLicznik(0);
  }

  return (
    <div>
      <h4>Licznik: {licznik}</h4>
      <button type="button" className="btn btn-primary me-1" onClick={zwieksz}>+</button>
      <button type="button" className="btn btn-primary me-1" onClick={zmniejsz}>-</button>
      <button type="button" className="btn btn-secondary" onClick={zeruj}>Zeruj</button>
    </div>
  );
}

//@ STATE-02 | functional update setX(poprzedni => ...): only inside timers or for several updates in a row | useState
export function StanFunkcyjny() {
  const [punkty, setPunkty] = useState(0);

  function dodajTrzy() {
    setPunkty((poprzednie) => poprzednie + 1);   // with setPunkty(punkty + 1) three times you'd get only +1
    setPunkty((poprzednie) => poprzednie + 1);
    setPunkty((poprzednie) => poprzednie + 1);
  }

  return (
    <div>
      <p>Punkty: {punkty}</p>
      <button type="button" className="btn btn-primary" onClick={dodajTrzy}>+3</button>
    </div>
  );
}

//@ STATE-03 | toggle boolean (show / hide, on / off) | useState
export function StanPrzelacz() {
  const [widoczny, setWidoczny] = useState(false);

  function przelacz() {
    setWidoczny(!widoczny);
  }

  return (
    <div>
      <button type="button" className="btn btn-info mb-2" onClick={przelacz}>
        {widoczny ? 'Ukryj' : 'Pokaż'}
      </button>
      {widoczny && <p>Tajna treść</p>}
    </div>
  );
}

//@ STATE-04 | increment a field of ONE object in an array by id (25.01 Pobierz) | useState
export function StanObiektWTablicy() {
  const [zdjecia, setZdjecia] = useState([
    { id: 0, alt: 'Mak', downloads: 35 },
    { id: 1, alt: 'Bratek', downloads: 43 },
  ]);

  function pobierz(id) {
    const nowe = zdjecia.map((zdjecie) => {
      if (zdjecie.id === id) {
        return { ...zdjecie, downloads: zdjecie.downloads + 1 };   // a changed COPY of this one object
      }
      return zdjecie;
    });
    setZdjecia(nowe);
  }

  return (
    <ul>
      {zdjecia.map((zdjecie) => (
        <li key={zdjecie.id}>
          {zdjecie.alt} - Pobrań: {zdjecie.downloads}{' '}
          <button type="button" className="btn btn-success btn-sm" onClick={() => pobierz(zdjecie.id)}>Pobierz</button>
        </li>
      ))}
    </ul>
  );
}

//@ STATE-05 | add an item to an array (spread, new id) | useState
export function StanDodaj() {
  const [zadania, setZadania] = useState([{ id: 1, tekst: 'Zakupy' }]);
  const [nowe, setNowe] = useState('');

  function dodaj(e) {
    e.preventDefault();
    if (nowe.trim() !== '') {
      setZadania([...zadania, { id: Date.now(), tekst: nowe }]);
      setNowe('');
    }
  }

  return (
    <form onSubmit={dodaj}>
      <div className="form-group mb-2">
        <label htmlFor="nowe">Nowe zadanie:</label>
        <input type="text" className="form-control" id="nowe" value={nowe} onChange={(e) => setNowe(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary mb-2">Dodaj</button>
      <ul>
        {zadania.map((zadanie) => <li key={zadanie.id}>{zadanie.tekst}</li>)}
      </ul>
    </form>
  );
}

//@ STATE-06 | remove an item from an array (filter by id) | useState
export function StanUsun() {
  const [osoby, setOsoby] = useState([
    { id: 1, imie: 'Anna' },
    { id: 2, imie: 'Jan' },
    { id: 3, imie: 'Ola' },
  ]);

  function usun(id) {
    setOsoby(osoby.filter((osoba) => osoba.id !== id));
  }

  return (
    <ul className="list-group">
      {osoby.map((osoba) => (
        <li key={osoba.id} className="list-group-item d-flex justify-content-between">
          {osoba.imie}
          <button type="button" className="btn btn-danger btn-sm" onClick={() => usun(osoba.id)}>Usuń</button>
        </li>
      ))}
    </ul>
  );
}

//@ STATE-07 | toggle a boolean field of one item (done / not done) | useState
export function StanOdhacz() {
  const [lista, setLista] = useState([
    { id: 1, tekst: 'Nauczyć się React', zrobione: false },
    { id: 2, tekst: 'Zdać INF.04', zrobione: false },
  ]);

  function przelacz(id) {
    const nowa = lista.map((zadanie) => {
      if (zadanie.id === id) {
        return { ...zadanie, zrobione: !zadanie.zrobione };
      }
      return zadanie;
    });
    setLista(nowa);
  }

  return (
    <ul>
      {lista.map((zadanie) => (
        <li key={zadanie.id} onClick={() => przelacz(zadanie.id)} className={zadanie.zrobione ? 'text-decoration-line-through' : ''}>
          {zadanie.tekst}
        </li>
      ))}
    </ul>
  );
}

//@ STATE-08 | update one field of an object in state (spread) | useState
export function StanObiekt() {
  const [osoba, setOsoba] = useState({ imie: 'Jan', wiek: 18 });

  function postarz() {
    setOsoba({ ...osoba, wiek: osoba.wiek + 1 });
  }

  return (
    <div>
      <p>{osoba.imie}, wiek: {osoba.wiek}</p>
      <button type="button" className="btn btn-primary" onClick={postarz}>Urodziny</button>
    </div>
  );
}

//@ STATE-09 | change value at index in array of numbers (copy, change, set) | useState
export function StanIndeks() {
  const [glosy, setGlosy] = useState([0, 0, 0]);
  const kandydaci = ['A', 'B', 'C'];

  function glosuj(indeks) {
    const kopia = [...glosy];
    kopia[indeks] = kopia[indeks] + 1;
    setGlosy(kopia);
  }

  return (
    <div>
      {kandydaci.map((kandydat, indeks) => (
        <button key={kandydat} type="button" className="btn btn-outline-primary me-1" onClick={() => glosuj(indeks)}>
          {kandydat}: {glosy[indeks]}
        </button>
      ))}
    </div>
  );
}

//@ STATE-10 | derived value: compute from state in render, don't store it | useState
export function StanWyliczony() {
  const [ilosc, setIlosc] = useState(1);
  const cena = 19.99;
  const razem = ilosc * cena;              // no extra useState needed

  return (
    <div className="form-group">
      <label htmlFor="ilosc">Ilość:</label>
      <input type="number" className="form-control" id="ilosc" min="1" value={ilosc} onChange={(e) => setIlosc(Number(e.target.value))} />
      <p>Do zapłaty: {razem.toFixed(2)} zł</p>
    </div>
  );
}

//@ STATE-11 | several checkboxes -> array of selected values | useState
export function StanWieleCheckbox() {
  const dodatki = ['ser', 'szynka', 'pieczarki', 'oliwki'];
  const [wybrane, setWybrane] = useState([]);

  function zmien(dodatek, zaznaczony) {
    if (zaznaczony) {
      setWybrane([...wybrane, dodatek]);
    } else {
      setWybrane(wybrane.filter((element) => element !== dodatek));
    }
  }

  return (
    <div>
      {dodatki.map((dodatek) => (
        <div key={dodatek} className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id={`dodatek-${dodatek}`}
            checked={wybrane.includes(dodatek)}
            onChange={(e) => zmien(dodatek, e.target.checked)}
          />
          <label className="form-check-label" htmlFor={`dodatek-${dodatek}`}>{dodatek}</label>
        </div>
      ))}
      <p>Wybrane: {wybrane.join(', ')}</p>
    </div>
  );
}
