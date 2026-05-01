import { recipesDb } from "./db.jsx";

export const RECIPE_CATEGORIES = [
  "Өглөөний хоол",
  "Үдийн хоол",
  "Оройн хоол",
  "Зууш",
  "Амттан",
];

export const RECIPES = recipesDb;

export function findRecipeById(id) {
  return RECIPES.find((r) => r.id === id);
}

export function filterRecipes(category, query) {
  return RECIPES.filter((r) => {
    const matchesCategory = category === "Бүгд" || r.category === category;
    const matchesQuery =
      query.trim() === "" ||
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });
}
