// PRACTICE (not an official web task): "Gra w kości" - INF.04-01-26.01 mobile task rewritten for React.
// Patterns: array of objects in state, random numbers, click on image toggles a flag (opacity), sum with a loop.
// Copy to src/App.jsx + App.css. Images kosc0.png..kosc6.png -> public/assets/ (zad1.7z, password @Kosc6).
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import './App.css';

function App() {
  // each die: id, number of dots (0 = not thrown yet), does it take part in the next throw
  const [kosci, setKosci] = useState([
    { id: 1, oczka: 0, dostepna: true },
    { id: 2, oczka: 0, dostepna: true },
    { id: 3, oczka: 0, dostepna: true },
    { id: 4, oczka: 0, dostepna: true },
    { id: 5, oczka: 0, dostepna: true },
  ]);

  function losujOczka() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function rzut() {
    const nowe = kosci.map((kosc) => {
      if (kosc.dostepna) {
        return { ...kosc, oczka: losujOczka() };
      }
      return kosc;
    });
    setKosci(nowe);
  }

  function przelaczKosc(id) {
    const nowe = kosci.map((kosc) => {
      if (kosc.id === id) {
        return { ...kosc, dostepna: !kosc.dostepna };
      }
      return kosc;
    });
    setKosci(nowe);
  }

  let suma = 0;
  for (const kosc of kosci) {
    suma += kosc.oczka;
  }

  return (
    <div className="gra">
      <div>
        {kosci.map((kosc) => (
          <img
            key={kosc.id}
            src={`/assets/kosc${kosc.oczka}.png`}
            alt={`Kość ${kosc.id}: ${kosc.oczka}`}
            className={kosc.dostepna ? 'kosc' : 'kosc niedostepna'}
            onClick={() => przelaczKosc(kosc.id)}
          />
        ))}
      </div>
      <button type="button" className="btn btn-dark przycisk" onClick={rzut}>RZUT</button>
      <p className="wynik">{suma}</p>
    </div>
  );
}

export default App;
