import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { RecipeCard } from '../components/RecipeCard';

export function Favorites() {
  const navigate = useNavigate();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const handleRecipeClick = (id: number) => {
    navigate(`/recipe/${id}`);
  };

  return (
    <div>
      <button onClick={() => navigate('/')}>Back to Home</button>
      <h1>My Favorite Recipes</h1>

      {favorites.length === 0 ? (
        <div>
          <h2>No Favorites Yet</h2>
          <p>Start adding recipes to your favorites!</p>
          <button onClick={() => navigate('/')}>Browse Recipes</button>
        </div>
      ) : (
        <div>
          <p>You have {favorites.length} favorite recipes</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {favorites.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={isFavorite(recipe.id)}
                onToggleFavorite={toggleFavorite}
                onClick={handleRecipeClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
