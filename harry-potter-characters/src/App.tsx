import { useState } from 'react';
import data from './characters.json';
import CharacterCard from './CharacterCard';
import type { Character } from './types';

const characters: Character[] = data;
const houses = ['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'];

export default function App() {
  const [name, setName] = useState('');
  const [house, setHouse] = useState('');

  const filtered = characters.filter(character =>
    character.name.toLowerCase().includes(name.trim().toLowerCase()) &&
    (!house || character.house === house),
  );

  return (
    <>
      <header className="header">
        <div className="container">
          <h1>Harry Potter</h1>
          <p className="subtitle">View all characters from the Harry Potter universe</p>
          <div className="filters">
            <label className="filter name-filter">
              <span>Name</span>
              <input
                type="search"
                placeholder="Hermione"
                value={name}
                onChange={event => setName(event.target.value)}
              />
            </label>
            <label className="filter school-filter">
              <span>School</span>
              <select value={house} onChange={event => setHouse(event.target.value)}>
                <option value="">Choose one</option>
                {houses.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
          </div>
        </div>
      </header>
      <main className="container main">
        {filtered.length ? (
          <section className="cards" aria-label="Harry Potter characters">
            {filtered.map(character => <CharacterCard key={character.id} character={character} />)}
          </section>
        ) : (
          <p className="no-results" role="status">No characters found.</p>
        )}
      </main>
    </>
  );
}
