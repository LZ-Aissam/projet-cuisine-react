import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Recipe } from '../types/recipe';
import { getRecipeDetails } from '../services/tastyApi';
import { useFavorites } from '../hooks/useFavorites';

// composant pour afficher les details d'une recette
export function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  // charger la recette au montage
  useEffect(() => {
    const loadRecipe = async () => {
      if (!id) return;
      setLoading(true);
      setError('');
      try {
        const data = await getRecipeDetails(parseInt(id));
        setRecipe(data);
      } catch (err) {
        setError('Failed to load recipe details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadRecipe();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error || !recipe) return <div>{error || 'Recipe not found'} <button onClick={() => navigate('/')}>Back</button></div>;

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate('/')}>Back to Home</button>
      
      {recipe.thumbnail_url && <img src={recipe.thumbnail_url} alt={recipe.name} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />}
      
      <h1>{recipe.name}</h1>
      <button onClick={() => toggleFavorite(recipe)}>
        {isFavorite(recipe.id) ? 'Remove from Favorites' : 'Add to Favorites'}
      </button>
      
      {recipe.description && <p>{recipe.description}</p>}
      
      <div>
        {recipe.prep_time_minutes && <div><strong>Prep:</strong> {recipe.prep_time_minutes} min</div>}
        {recipe.cook_time_minutes && <div><strong>Cook:</strong> {recipe.cook_time_minutes} min</div>}
        {recipe.num_servings && <div><strong>Servings:</strong> {recipe.num_servings}</div>}
      </div>
      
      {recipe.sections && recipe.sections.length > 0 && (
        <div>
          <h2>Ingredients</h2>
          {recipe.sections.map((section, idx) => (
            <div key={idx}>
              {section.name && <h3>{section.name}</h3>}
              <ul>
                {section.components.map((comp) => (
                  <li key={comp.id}>{comp.raw_text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      
      {recipe.instructions && recipe.instructions.length > 0 && (
        <div>
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((inst) => (
              <li key={inst.id}>{inst.display_text}</li>
            ))}
          </ol>
        </div>
      )}
      
      {recipe.nutrition && (
        <div>
          <h2>Nutrition</h2>
          {recipe.nutrition.calories && <div>Calories: {recipe.nutrition.calories}</div>}
          {recipe.nutrition.protein && <div>Protein: {recipe.nutrition.protein}g</div>}
          {recipe.nutrition.fat && <div>Fat: {recipe.nutrition.fat}g</div>}
          {recipe.nutrition.carbohydrates && <div>Carbs: {recipe.nutrition.carbohydrates}g</div>}
        </div>
      )}
    </div>
  );
}
