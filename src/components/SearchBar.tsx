import { useState } from 'react';
import type { FormEvent } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void; // fonction appelée quand on cherche
  onClear: () => void; // fonction pour effacer la recherche
}

// composant barre de recherche
export function SearchBar({ onSearch, onClear }: SearchBarProps) {
  // state pour stocker ce que l'utilisateur tape
  const [query, setQuery] = useState('');

  // fonction quand on submit le form
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // évite le rechargement
    if (query.trim()) { // verifi que c'est pas vide
      onSearch(query.trim()); // appelle la fonction de recherche
    }
  };

  // fonction pour clear
  const handleClear = () => {
    setQuery(''); // vide le champ
    onClear(); // appelle la fonction pour réafficher toutes les recettes
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '20px'
      }}
    >
      {/* champ de recherche */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)} // met a jour quand on tape
        placeholder="Search recipes by name or ingredients..."
        style={{
          flex: 1,
          padding: '10px',
          border: '1px solid #ccc'
        }}
      />

      {/* bouton search */}
      <button
        type="submit"
        style={{
          padding: '10px 20px',
          backgroundColor: '#2196F3',
          color: 'white',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Search
      </button>

      {/* bouton clear (seulement si ya du texte) */}
      {query && (
        <button
          type="button"
          onClick={handleClear}
          style={{
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Clear
        </button>
      )}
    </form>
  );
}
