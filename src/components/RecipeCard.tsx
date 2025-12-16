import type { Recipe } from '../types/recipe';

// interface pour les props que le composant recoit
interface RecipeCardProps {
  recipe: Recipe; // l'objet recette avec toutes les infos
  isFavorite: boolean; // est-ce que c'est dans les favoris?
  onToggleFavorite: (recipe: Recipe) => void; // fonction pour ajouter/enlever des favoris
  onClick: (id: number) => void; // fonction quand on clique sur la carte
}

// composant pour afficher une carte de recette
export function RecipeCard({ recipe, isFavorite, onToggleFavorite, onClick }: RecipeCardProps) {
  // on calcule le temps total (parfois l'API renvoi que le cook_time)
  const totalTime = recipe.total_time_minutes || recipe.cook_time_minutes || 0;

  return (
    // carte principale
    <div style={{
      backgroundColor: 'white',
      border: '1px solid #ddd',
      padding: '10px'
    }}>
      {/* image de la recette, cliquable */}
      <div
        onClick={() => onClick(recipe.id)}
        style={{
          width: '100%',
          height: '180px',
          cursor: 'pointer',
          backgroundColor: '#eee'
        }}
      >
        {recipe.thumbnail_url ? (
          // si ya une image on l'affiche
          <img
            src={recipe.thumbnail_url}
            alt={recipe.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          // sinon on met un placeholder
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ccc',
            color: '#666'
          }}>
            No Image
          </div>
        )}
      </div>

      {/* contenu de la carte avec le titre et les infos */}
      <div style={{ padding: '10px 0' }}>
        {/* titre cliquable aussi */}
        <h3
          onClick={() => onClick(recipe.id)}
          style={{
            margin: '10px 0',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          {recipe.name}
        </h3>

        {/* affichage des infos (temps et portions) */}
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '8px',
          fontSize: '13px',
          color: '#666'
        }}>
          {/* temps total si disponible */}
          {totalTime > 0 && (
            <span>
              {totalTime} min
            </span>
          )}
          {/* nombre de portions */}
          {recipe.num_servings && (
            <span>
              {recipe.num_servings} servings
            </span>
          )}
        </div>

        {/* note/rating de la recette */}
        {recipe.user_ratings && (
          <div style={{
            fontSize: '13px',
            color: '#ff9800',
            marginBottom: '10px'
          }}>
            {Math.round(recipe.user_ratings.score * 100)}%
            ({recipe.user_ratings.count_positive + recipe.user_ratings.count_negative} ratings)
          </div>
        )}

        {/* bouton pour ajouter/enlever des favoris */}
        <button
          onClick={(e) => {
            e.stopPropagation(); // empeche le clic de se propager au parent
            onToggleFavorite(recipe);
          }}
          style={{
            width: '100%',
            padding: '8px',
            border: '1px solid #ccc',
            backgroundColor: isFavorite ? '#ffebee' : 'white', // couleur différente si favoris
            color: isFavorite ? '#f44336' : 'black',
            cursor: 'pointer'
          }}
        >
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
      </div>
    </div>
  );
}
