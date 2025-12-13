export interface Recipe {
  id: number;
  name: string;
  description: string;
  thumbnail_url?: string;
  video_url?: string;
  cook_time_minutes?: number;
  prep_time_minutes?: number;
  total_time_minutes?: number;
  num_servings?: number;
  sections?: Section[];
  instructions?: Instruction[];
  tags?: Tag[];
  user_ratings?: {
    count_positive: number;
    count_negative: number;
    score: number;
  };
  tips_and_ratings_enabled?: boolean;
  credits?: Credit[];
  nutrition?: Nutrition;
}

export interface Section {
  components: Component[];
  name: string | null;
  position: number;
}

export interface Component {
  id: number;
  raw_text: string;
  extra_comment?: string;
  ingredient: Ingredient;
  position: number;
}

export interface Ingredient {
  id: number;
  name: string;
  display_singular?: string;
  display_plural?: string;
}

export interface Instruction {
  id: number;
  display_text: string;
  position: number;
  start_time?: number;
  end_time?: number;
  temperature?: number;
}

export interface Tag {
  id: number;
  name: string;
  display_name: string;
  type: string;
}

export interface Credit {
  name: string;
  type: string;
}

export interface Nutrition {
  calories?: number;
  carbohydrates?: number;
  fat?: number;
  protein?: number;
  sugar?: number;
  fiber?: number;
}

// API Response types
export interface RecipeListResponse {
  count: number;
  results: Recipe[];
}
