import { useState } from 'react';
import type { Character } from './types';

interface Props {
  character: Character;
}

export default function CharacterCard({ character }: Props) {
  const [imageError, setImageError] = useState(false);
  const initials = character.name.split(' ').slice(0, 2).map(word => word[0]).join('');
  return (
    <article className="card">
      {character.image && !imageError ? (
        <img
          className="portrait"
          src={import.meta.env.BASE_URL + character.image}
          alt={character.name}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="portrait portrait-placeholder" aria-hidden="true">{initials}</div>
      )}
      <div className="card-content">
        <h2>{character.name}</h2>
        <dl>
          <div><dt>Actor:</dt><dd>{character.actor || 'Unknown'}</dd></div>
          <div><dt>Gender:</dt><dd>{character.gender || 'Unknown'}</dd></div>
          <div><dt>House:</dt><dd>{character.house || 'Unknown'}</dd></div>
          <div><dt>Wand core:</dt><dd>{character.wandCore || 'Unknown'}</dd></div>
          <div><dt>Alive:</dt><dd>{character.alive ? 'yes' : 'no'}</dd></div>
        </dl>
      </div>
    </article>
  );
}
