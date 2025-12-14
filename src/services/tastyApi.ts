import type { Recipe, RecipeListResponse } from '../types/recipe';

const API_KEY = import.meta.env.VITE_TASTY_API_KEY || 'YOUR_API_KEY_HERE';
const API_HOST = 'tasty.p.rapidapi.com';
const BASE_URL = 'https://tasty.p.rapidapi.com';

const headers = {
  'x-rapidapi-key': API_KEY,
  'x-rapidapi-host': API_HOST
};

// fonction pour récupérer les recettes
export async function fetchRecipes(from: number = 0, size: number = 20): Promise<Recipe[]> {
  try {
    const response = await fetch(`${BASE_URL}/recipes/list?from=${from}&size=${size}`, {
      method: 'GET',
      headers: headers
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data: RecipeListResponse = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
}

// fonction pour rechercher des recettes
export async function searchRecipes(query: string, from: number = 0, size: number = 20): Promise<Recipe[]> {
  try {
    const response = await fetch(`${BASE_URL}/recipes/list?from=${from}&size=${size}&q=${encodeURIComponent(query)}`, {
      method: 'GET',
      headers: headers
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data: RecipeListResponse = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error searching recipes:', error);
    throw error;
  }
}

// fonction pour avoir les détails d'une recette
export async function getRecipeDetails(id: number): Promise<Recipe> {
  try {
    const response = await fetch(`${BASE_URL}/recipes/get-more-info?id=${id}`, {
      method: 'GET',
      headers: headers
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    throw error;
  }
}
