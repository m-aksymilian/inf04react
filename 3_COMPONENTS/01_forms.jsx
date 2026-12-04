// ======================================================================
// 01 FORMS - inputs, labels, select, checkbox, radio, submit.
// Each block = one mini component. At the exam paste its STATE lines and its
// FUNCTION into App, and its JSX into App's return. Keep ONE component (App).
// Key rules: label htmlFor = input id (meaningful id), form-group + form-control,
// className not class, every tag closed, onSubmit + e.preventDefault().
// ======================================================================
import { useState, useRef } from 'react';

//@ FORM-01 | text input + label + form-group, console.log on submit | useState
export function FormTekst() {
  const [imie, setImie] = useState('');

  function zapisz(e) {
    e.preventDefault();          // stops the page reload (?imie=... in the URL)
    console.log(imie);
  }

  return (
    <form onSubmit={zapisz}>
      <div className="form-group mb-3">
        <label htmlFor="imie">Imię i nazwisko:</label>
        <input
          type="text"
          className="form-control"
          id="imie"
          value={imie}
          onChange={(e) => setImie(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Zapisz</button>
    </form>
  );
}

//@ FORM-02 | number input -> Number(), check range, index into array (1-based) | useState
export function FormNumer() {
  const kursy = ['Programowanie w C#', 'Angular dla początkujących', 'Kurs Django'];   // the same array as LIST-01: paste it once
  const [numer, setNumer] = useState('');

  function zapiszNaKurs(e) {
    e.preventDefault();
    const liczba = Number(numer);     // input value is ALWAYS a string
    if (Number.isInteger(liczba) && liczba >= 1 && liczba <= kursy.length) {
      console.log(kursy[liczba - 1]);
    } else {
      console.log('Nieprawidłowy numer kursu');
    }
  }

  return (
    <form onSubmit={zapiszNaKurs}>
      <div className="form-group mb-3">
        <label htmlFor="numer">Numer kursu:</label>
        <input
          type="number"
          className="form-control"
          id="numer"
          value={numer}
          onChange={(e) => setNumer(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Zapisz do kursu</button>
    </form>
  );
}

//@ FORM-03 | select with fixed options (first empty), logs option VALUE | useState
export function FormSelect() {
  const [rodzaj, setRodzaj] = useState('');

  function dodaj(e) {
    e.preventDefault();
    console.log(`rodzaj: ${rodzaj}`);
  }

  return (
    <form onSubmit={dodaj}>
      <div className="form-group mb-3">
        <label htmlFor="rodzaj">Rodzaj</label>
        <select
          className="form-control form-select"
          id="rodzaj"
          value={rodzaj}
          onChange={(e) => setRodzaj(e.target.value)}
        >
          <option value=""></option>
          <option value="1">Komedia</option>
          <option value="2">Obyczajowy</option>
          <option value="3">Sensacyjny</option>
          <option value="4">Horror</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary">Dodaj</button>
    </form>
  );
}

//@ FORM-04 | select generated from an array with .map | useState
export function FormSelectZTablicy() {
  const miasta = ['Warszawa', 'Kraków', 'Gdańsk', 'Wrocław'];
  const [wybraneMiasto, setWybraneMiasto] = useState(miasta[0]);

  return (
    <div className="form-group mb-3">
      <label htmlFor="miasto">Miasto:</label>
      <select
        className="form-control form-select"
        id="miasto"
        value={wybraneMiasto}
        onChange={(e) => setWybraneMiasto(e.target.value)}
      >
        {miasta.map((miasto) => (
          <option key={miasto} value={miasto}>{miasto}</option>
        ))}
      </select>
      <p>Wybrano: {wybraneMiasto}</p>
    </div>
  );
}

//@ FORM-05 | checkbox (checked by default) -> e.target.checked | useState
export function FormCheckbox() {
  const [zgoda, setZgoda] = useState(true);

  return (
    <div className="form-group form-check mb-3">
      <input
        type="checkbox"
        className="form-check-input"
        id="zgoda"
        checked={zgoda}
        onChange={(e) => setZgoda(e.target.checked)}
      />
      <label className="form-check-label" htmlFor="zgoda">Akceptuję regulamin</label>
      <p>{zgoda ? 'zaznaczony' : 'odznaczony'}</p>
    </div>
  );
}

//@ FORM-06 | checkbox controls disabled of another input (26.06 haslo) | useState
export function FormCheckboxDisabled() {
  const [generuj, setGeneruj] = useState(true);
  const [haslo, setHaslo] = useState('');

  return (
    <div className="form-group mb-3">
      <input
        type="checkbox"
        className="form-check-input"
        id="generuj"
        checked={generuj}
        onChange={(e) => setGeneruj(e.target.checked)}
      />
      <label className="form-check-label ms-1" htmlFor="generuj">Wygeneruj hasło</label>
      <br />
      <label htmlFor="haslo">Hasło:</label>
      <input
        type="password"
        className="form-control"
        id="haslo"
        disabled={generuj}
        value={haslo}
        onChange={(e) => setHaslo(e.target.value)}
      />
    </div>
  );
}

//@ FORM-07 | switches (form-switch, inline) for several categories (25.01) | useState
export function FormPrzelaczniki() {
  const [kwiaty, setKwiaty] = useState(true);
  const [zwierzeta, setZwierzeta] = useState(true);

  // the 25.01 key wants a FUNCTION for each switch
  function zmienKwiaty() {
    setKwiaty(!kwiaty);
  }

  function zmienZwierzeta() {
    setZwierzeta(!zwierzeta);
  }

  return (
    <div>
      <div className="form-check form-switch form-check-inline">
        <input
          className="form-check-input"
          type="checkbox"
          id="kwiaty"
          checked={kwiaty}
          onChange={zmienKwiaty}
        />
        <label className="form-check-label" htmlFor="kwiaty">Kwiaty</label>
      </div>
      <div className="form-check form-switch form-check-inline">
        <input
          className="form-check-input"
          type="checkbox"
          id="zwierzeta"
          checked={zwierzeta}
          onChange={zmienZwierzeta}
        />
        <label className="form-check-label" htmlFor="zwierzeta">Zwierzęta</label>
      </div>
      <p>{kwiaty ? 'kwiaty włączone' : 'kwiaty wyłączone'}</p>
    </div>
  );
}

//@ FORM-08 | radio buttons (one value from a group) | useState
export function FormRadio() {
  const [plec, setPlec] = useState('K');

  return (
    <div className="form-group mb-3">
      <div className="form-check">
        <input
          className="form-check-input"
          type="radio"
          name="plec"
          id="kobieta"
          checked={plec === 'K'}
          onChange={() => setPlec('K')}
        />
        <label className="form-check-label" htmlFor="kobieta">Kobieta</label>
      </div>
      <div className="form-check">
        <input
          className="form-check-input"
          type="radio"
          name="plec"
          id="mezczyzna"
          checked={plec === 'M'}
          onChange={() => setPlec('M')}
        />
        <label className="form-check-label" htmlFor="mezczyzna">Mężczyzna</label>
      </div>
      <p>Wybrano: {plec}</p>
    </div>
  );
}

//@ FORM-09 | radio group generated from an array | useState
export function FormRadioZTablicy() {
  const rozmiary = ['S', 'M', 'L', 'XL'];
  const [rozmiar, setRozmiar] = useState('M');

  return (
    <div className="form-group mb-3">
      {rozmiary.map((element) => (
        <div key={element} className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="radio"
            name="rozmiar"
            id={`rozmiar${element}`}
            checked={rozmiar === element}
            onChange={() => setRozmiar(element)}
          />
          <label className="form-check-label" htmlFor={`rozmiar${element}`}>{element}</label>
        </div>
      ))}
      <p>Rozmiar: {rozmiar}</p>
    </div>
  );
}

//@ FORM-10 | textarea + character counter | useState
export function FormTextarea() {
  const [opis, setOpis] = useState('');

  return (
    <div className="form-group mb-3">
      <label htmlFor="opis">Opis:</label>
      <textarea
        className="form-control"
        id="opis"
        rows="3"
        maxLength={200}
        value={opis}
        onChange={(e) => setOpis(e.target.value)}
      ></textarea>
      <small className="text-muted">{opis.length}/200</small>
    </div>
  );
}

//@ FORM-11 | save a SNAPSHOT on submit, show it below the form (26.06) | useState
export function FormZapisane() {
  const [adres, setAdres] = useState('');
  const [zapisanyAdres, setZapisanyAdres] = useState('');   // initial = what the illustration shows

  function zapisz(e) {
    e.preventDefault();
    setZapisanyAdres(adres);
  }

  return (
    <div>
      <form onSubmit={zapisz}>
        <div className="form-group m-2">
          <label htmlFor="adres">Adres WWW:</label>
          <input
            type="text"
            className="form-control"
            id="adres"
            placeholder="Adres strony WWW"
            value={adres}
            onChange={(e) => setAdres(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary m-2">Zapisz</button>
      </form>
      <p className="p-2 text-primary lead">Adres: {zapisanyAdres}</p>
    </div>
  );
}

//@ FORM-12 | validation: required fields, message on the page | useState
export function FormWalidacja() {
  const [login, setLogin] = useState('');
  const [haslo, setHaslo] = useState('');
  const [komunikat, setKomunikat] = useState('');

  function zaloguj(e) {
    e.preventDefault();
    if (login.trim() === '' || haslo.trim() === '') {
      setKomunikat('Wypełnij wszystkie pola');
    } else if (haslo.length < 8) {
      setKomunikat('Hasło musi mieć co najmniej 8 znaków');
    } else {
      setKomunikat(`Zalogowano: ${login}`);
    }
  }

  return (
    <form onSubmit={zaloguj}>
      <div className="form-group mb-2">
        <label htmlFor="login">Login:</label>
        <input type="text" className="form-control" id="login" value={login} onChange={(e) => setLogin(e.target.value)} />
      </div>
      <div className="form-group mb-2">
        <label htmlFor="hasloLogowania">Hasło:</label>
        <input type="password" className="form-control" id="hasloLogowania" value={haslo} onChange={(e) => setHaslo(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary">Zaloguj</button>
      <p className="mt-2">{komunikat}</p>
    </form>
  );
}

//@ FORM-13 | clear the form after submit (reset all states) | useState
export function FormCzysc() {
  const [produkt, setProdukt] = useState('');
  const [ilosc, setIlosc] = useState('1');

  function dodajProdukt(e) {
    e.preventDefault();
    console.log(`${produkt} x ${ilosc}`);
    setProdukt('');            // every field back to its start value
    setIlosc('1');
  }

  return (
    <form onSubmit={dodajProdukt}>
      <div className="form-group mb-2">
        <label htmlFor="produkt">Produkt:</label>
        <input type="text" className="form-control" id="produkt" value={produkt} onChange={(e) => setProdukt(e.target.value)} />
      </div>
      <div className="form-group mb-2">
        <label htmlFor="iloscSztuk">Ilość:</label>
        <input type="number" className="form-control" id="iloscSztuk" value={ilosc} onChange={(e) => setIlosc(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary">Dodaj</button>
    </form>
  );
}

//@ FORM-14 | button with onClick for an ACTION without a form (Losuj, Dalej, Pobierz) | useState
export function FormPrzycisk() {
  const [liczba, setLiczba] = useState(0);

  // fields to read? use a <form onSubmit> (FORM-01). Just an action? a button with onClick:
  function losuj() {
    setLiczba(Math.floor(Math.random() * 6) + 1);
  }

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={losuj}>Losuj</button>
      <p className="mt-2">Wylosowano: {liczba}</p>
    </div>
  );
}

//@ FORM-15 | range slider with live value | useState
export function FormSuwak() {
  const [glosnosc, setGlosnosc] = useState(50);

  return (
    <div className="form-group mb-3">
      <label htmlFor="glosnosc" className="form-label">Głośność: {glosnosc}</label>
      <input
        type="range"
        className="form-range"
        id="glosnosc"
        min="0"
        max="100"
        value={glosnosc}
        onChange={(e) => setGlosnosc(Number(e.target.value))}
      />
    </div>
  );
}

//@ FORM-16 | useRef: put the cursor back in a field after clearing the form (focus) | useState, useRef
export function FormRef() {
  const [nazwisko, setNazwisko] = useState('');
  const nazwiskoRef = useRef(null);

  function wyczysc() {
    setNazwisko('');
    nazwiskoRef.current.focus();      // the React way to reach an input (no DOM methods)
  }

  return (
    <div className="form-group mb-3">
      <label htmlFor="nazwisko">Nazwisko:</label>
      <input
        type="text"
        className="form-control"
        id="nazwisko"
        ref={nazwiskoRef}
        value={nazwisko}
        onChange={(e) => setNazwisko(e.target.value)}
      />
      <button type="button" className="btn btn-secondary mt-2" onClick={wyczysc}>Wyczyść</button>
    </div>
  );
}

//@ FORM-17 | date + tel inputs (time / email work the same; type only changes the picker) | useState
export function FormTypyPol() {
  const [data, setData] = useState('');
  const [telefon, setTelefon] = useState('');

  return (
    <div>
      <div className="form-group mb-2">
        <label htmlFor="data">Data wizyty:</label>
        <input type="date" className="form-control" id="data" value={data} onChange={(e) => setData(e.target.value)} />
      </div>
      <div className="form-group mb-2">
        <label htmlFor="telefon">Telefon:</label>
        <input type="tel" className="form-control" id="telefon" placeholder="123-456-789" value={telefon} onChange={(e) => setTelefon(e.target.value)} />
      </div>
      <p>data (format RRRR-MM-DD): {data}</p>
    </div>
  );
}
