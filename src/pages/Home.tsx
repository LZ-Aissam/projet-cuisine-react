import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Recipe } from '../types/recipe';
import { fetchRecipes, searchRecipes } from '../services/tastyApi';
import { useFavorites } from '../hooks/useFavorites';
import { RecipeCard } from '../components/RecipeCard';
import { SearchBar } from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';

// composant principal de la page d'accueil
export function Home() {
  // states pour gérer les données
  const [recipes, setRecipes] = useState<Recipe[]>([]); // liste des recettes
  const [loading, setLoading] = useState(true); // état de chargement
  const [error, setError] = useState(''); // message d'erreur
  const [isSearching, setIsSearching] = useState(false); // est-ce qu'on est en mode recherche?
  
  const navigate = useNavigate(); // pour naviguer entre les pages
  const { logout } = useAuth(); // fonction de déconnexion
  const { isFavorite, toggleFavorite } = useFavorites(); // gestion des favoris

  // useEffect qui se lance au démarrage pour charger les recettes
  useEffect(() => {
    loadRecipes();
  }, []); // tableau vide = execute qu'une seule fois au montage

  // fonction async pour charger les recettes par défaut
  const loadRecipes = async () => {
    setLoading(true);
    setError('');
    setIsSearching(false);
    try {
      // appel API pour récuperer les recettes
      const data = await fetchRecipes(0, 20);
      setRecipes(data);
    } catch (err) {
      setError('Failed to load recipes. Please check your API key.');
      console.error(err);
    } finally {
      setLoading(false); // on arrete le loading dans tous les cas
    }
  };

  // fonction pour chercher des recettes
  const handleSearch = async (query: string) => {
    setLoading(true);
    setError('');
    setIsSearching(true); // on passe en mode search
    try {
      const data = await searchRecipes(query, 0, 20);
      setRecipes(data);
    } catch (err) {
      setError('Failed to search recipes. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // fonction pour effacer la recherche
  const handleClearSearch = () => {
    loadRecipes(); // on recharge les recettes par défaut
  };

  // fonction quand on clique sur une recette
  const handleRecipeClick = (id: number) => {
    navigate(`/recipe/${id}`); // navigation vers la page détail
  };

  // fonction de déconnexion
  const handleLogout = () => {
    logout();
    navigate('/login'); // retour au login
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* header avec titre et boutons */}
      <header style={{
        backgroundColor: 'white',
        padding: '15px',
        borderBottom: '2px solid #ddd'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h1 style={{ margin: '0 0 10px 0' }}>Tasty Recipes</h1>
          <div style={{ marginTop: '10px' }}>
            {/* bouton favoris */}
            <button
              onClick={() => navigate('/favorites')}
              style={{
                padding: '8px 15px',
                marginRight: '10px',
                border: '1px solid #ff6b6b',
                backgroundColor: '#ff6b6b',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              My Favorites
            </button>
            {/* bouton logout */}
            <button
              onClick={handleLogout}
              style={{
                padding: '8px 15px',
                marginRight: '10px',
                border: '1px solid #ccc',
                backgroundColor: 'white',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* contenu principal */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px'
      }}>
        {/* barre de recherche */}
        <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />

        {/* affichage du loading */}
        {loading && <div style={{ textAlign: 'center', padding: '30px' }}>Loading recipes...</div>}

        {/* affichage des erreurs */}
        {error && <div style={{ textAlign: 'center', padding: '30px', color: 'red', background: '#ffe6e6' }}>{error}</div>}

        {/* si pas de résultats */}
        {!loading && !error && recipes.length === 0 && (
          <div style={{ textAlign: 'center', padding: '30px' }}>
            No recipes found. Try a different search term.
          </div>
        )}

        {/* affichage des recettes */}
        {!loading && !error && recipes.length > 0 && (
          <>
            <div style={{ marginBottom: '15px', fontWeight: 'bold' }}>
              {isSearching ? 'Search results' : 'Popular recipes'} - {recipes.length} recipes
            </div>
            {/* grille de recettes */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px'
            }}>
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={isFavorite(recipe.id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={handleRecipeClick}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
