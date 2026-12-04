// ======================================================================
// 02 LISTS & ARRAYS - render arrays with .map (key!), filter, find, sort, sum.
// Key rule: lists MUST come from a loop and work for ANY array length.
// Never hard-code <li>. Use array.length for counts.
// ======================================================================
import { useState } from 'react';

//@ LIST-01 | count (length) + numbered list <ol> from array of strings (22.06) | -
export function ListaOl() {
  const kursy = ['Programowanie w C#', 'Angular dla początkujących', 'Kurs Django'];

  return (
    <div>
      <h2>Liczba kursów: {kursy.length}</h2>
      <ol>
        {kursy.map((kurs) => (
          <li key={kurs}>{kurs}</li>
        ))}
      </ol>
    </div>
  );
}

//@ LIST-02 | map with index (number before item) | -
export function ListaZIndeksem() {
  const produkty = ['Chleb', 'Mleko', 'Masło'];

  return (
    <ul className="list-group">
      {produkty.map((produkt, indeks) => (
        <li key={produkt} className="list-group-item">{indeks + 1}. {produkt}</li>
      ))}
    </ul>
  );
}

//@ LIST-03 | array of objects -> table rows | -
export function ListaTabela() {
  const uczniowie = [
    { id: 1, imie: 'Anna', ocena: 5 },
    { id: 2, imie: 'Jan', ocena: 3 },
    { id: 3, imie: 'Ola', ocena: 4 },
  ];

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Lp.</th>
          <th>Imię</th>
          <th>Ocena</th>
        </tr>
      </thead>
      <tbody>
        {uczniowie.map((uczen) => (
          <tr key={uczen.id}>
            <td>{uczen.id}</td>
            <td>{uczen.imie}</td>
            <td>{uczen.ocena}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

//@ LIST-04 | array of objects -> cards side by side (img + h4 + button) (25.01) | - (images in public/assets)
export function ListaKarty() {
  // with "Pobierz" +1 this array becomes state instead: const [zdjecia, setZdjecia] = useState([...]) (STATE-04)
  const zdjecia = [
    { id: 0, alt: 'Mak', filename: 'obraz1.jpg', downloads: 35 },
    { id: 1, alt: 'Bratek', filename: 'obraz2.jpg', downloads: 43 },
  ];

  return (
    <div className="d-flex flex-wrap">
      {zdjecia.map((zdjecie) => (
        <div key={zdjecie.id} className="text-center">
          <img src={`/assets/${zdjecie.filename}`} alt={zdjecie.alt} className="rounded m-1" width="120" />
          <h4>Pobrań: {zdjecie.downloads}</h4>
          <button type="button" className="btn btn-success">Pobierz</button>   {/* +1 on click: STATE-04 */}
        </div>
      ))}
    </div>
  );
}

//@ LIST-05 | render only items that pass a condition (filter -> map) | -
export function ListaFiltr() {
  const oceny = [5, 2, 4, 1, 3, 6];
  const zdane = oceny.filter((ocena) => ocena >= 2);

  return (
    <p>Zdane oceny ({zdane.length}): {zdane.join(', ')}</p>
  );
}

//@ LIST-06 | condition INSIDE map: function with if + return (25.01 key wording) | useState
export function ListaWarunekWMap() {
  const [pokazParzyste, setPokazParzyste] = useState(true);
  const liczby = [1, 2, 3, 4, 5, 6];

  function przelacz() {
    setPokazParzyste(!pokazParzyste);
  }

  function rysuj(liczba) {
    if (liczba % 2 === 0 && !pokazParzyste) {
      return null;                     // nothing is rendered for this element
    }
    return <span key={liczba} className="badge bg-primary me-1">{liczba}</span>;
  }

  return (
    <div>
      <button type="button" className="btn btn-sm btn-outline-secondary mb-2" onClick={przelacz}>
        parzyste: {pokazParzyste ? 'widoczne' : 'ukryte'}
      </button>
      <div>{liczby.map((liczba) => rysuj(liczba))}</div>
    </div>
  );
}

//@ LIST-07 | find one element by id / by name | -
export function ListaFind() {
  const osoby = [
    { id: 1, imie: 'Anna' },
    { id: 2, imie: 'Jan' },
  ];
  const szukana = osoby.find((osoba) => osoba.id === 2);              // undefined if not found
  const indeks = osoby.findIndex((osoba) => osoba.imie === 'Anna');   // -1 if not found

  return (
    <p>find: {szukana !== undefined ? szukana.imie : 'brak'}, findIndex: {indeks}</p>
  );
}

//@ LIST-08 | sort a COPY of numbers (never sort state in place) | -
export function ListaSort() {
  const liczby = [10, 2, 33, 4];
  const rosnaco = [...liczby].sort((a, b) => a - b);      // without (a, b) => a - b: "10" < "2"!
  const malejaco = [...liczby].sort((a, b) => b - a);

  return (
    <p>rosnąco: {rosnaco.join(', ')} · malejąco: {malejaco.join(', ')}</p>
  );
}

//@ LIST-09 | sum / average / min / max of an array (one loop) | -
export function ListaStatystyki() {
  const ceny = [12.5, 7, 30, 4.99];
  let suma = 0;
  let min = ceny[0];
  let max = ceny[0];
  for (const cena of ceny) {
    suma = suma + cena;
    if (cena < min) {
      min = cena;
    }
    if (cena > max) {
      max = cena;
    }
  }
  const srednia = suma / ceny.length;

  return (
    <p>suma: {suma.toFixed(2)}, średnia: {srednia.toFixed(2)}, min: {min}, max: {max}</p>
  );
}

//@ LIST-10 | search box: filter list by typed text (case-insensitive) | useState
export function ListaSzukaj() {
  const miasta = ['Warszawa', 'Kraków', 'Wrocław', 'Gdańsk', 'Poznań'];
  const [szukaj, setSzukaj] = useState('');
  const wynik = miasta.filter((miasto) => miasto.toLowerCase().includes(szukaj.toLowerCase()));

  return (
    <div>
      <div className="form-group mb-2">
        <label htmlFor="szukaj">Szukaj:</label>
        <input type="text" className="form-control" id="szukaj" value={szukaj} onChange={(e) => setSzukaj(e.target.value)} />
      </div>
      <ul>
        {wynik.map((miasto) => <li key={miasto}>{miasto}</li>)}
      </ul>
      {wynik.length === 0 && <p>Brak wyników</p>}
    </div>
  );
}

//@ LIST-11 | filter by category select (category numbers like in dane.txt) | useState
export function ListaKategorie() {
  const elementy = [
    { id: 1, nazwa: 'Róża', category: 1 },
    { id: 2, nazwa: 'Kot', category: 2 },
    { id: 3, nazwa: 'Fiat', category: 3 },
    { id: 4, nazwa: 'Tulipan', category: 1 },
  ];
  const [wybrana, setWybrana] = useState(0);                     // 0 = all

  function rysuj(element) {
    if (wybrana !== 0 && element.category !== wybrana) {
      return null;
    }
    return <li key={element.id}>{element.nazwa}</li>;
  }

  return (
    <div>
      <label htmlFor="kategoria">Kategoria:</label>
      <select className="form-control form-select mb-2" id="kategoria" value={wybrana} onChange={(e) => setWybrana(Number(e.target.value))}>
        <option value="0">wszystkie</option>
        <option value="1">kwiaty</option>
        <option value="2">zwierzęta</option>
        <option value="3">samochody</option>
      </select>
      <ul>{elementy.map((element) => rysuj(element))}</ul>
    </div>
  );
}

//@ LIST-12 | is it in the array? includes / indexOf | -
export function ListaSprawdz() {
  const koszyk = ['jabłko', 'banan'];

  return (
    <ul>
      <li>jest banan: {koszyk.includes('banan') ? 'tak' : 'nie'}</li>
      <li>indeks gruszki: {koszyk.indexOf('gruszka')} (-1 = brak)</li>
    </ul>
  );
}

//@ LIST-13 | nested map (array of arrays -> grid / board) | -
export function ListaZagniezdzona() {
  const plansza = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  return (
    <table className="table table-bordered w-auto">
      <tbody>
        {plansza.map((wiersz, numerWiersza) => (
          <tr key={numerWiersza}>
            {wiersz.map((pole) => <td key={pole}>{pole}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

//@ LIST-14 | array of numbers 1..n made with a loop | -
export function ListaZakres() {
  const n = 5;
  const liczby = [];
  for (let i = 1; i <= n; i++) {
    liczby.push(i);
  }

  return <p>{liczby.join(' ')}</p>;
}
