import avocadoToast from "./recipes/avocado-toast.png";
import buddhaBowl from "./recipes/buddha-bowl.png";
import salmonVeggies from "./recipes/salmon-veggies.png";
import smoothieBowl from "./recipes/smoothie-bowl.png";
import greekSalad from "./recipes/greek-salad.png";
import chickenQuinoa from "./recipes/chicken-quinoa.png";
import oatmealBerries from "./recipes/oatmeal-berries.png";
import energyBalls from "./recipes/energy-balls.png";
import yogurtParfait from "./recipes/yogurt-parfait.png";

export const RECIPE_IMAGES = {
  "avocado-toast": avocadoToast,
  "buddha-bowl": buddhaBowl,
  "salmon-veggies": salmonVeggies,
  "smoothie-bowl": smoothieBowl,
  "greek-salad": greekSalad,
  "chicken-quinoa": chickenQuinoa,
  "oatmeal-berries": oatmealBerries,
  "energy-balls": energyBalls,
  "yogurt-parfait": yogurtParfait,
};

export function getRecipeImage(id) {
  return RECIPE_IMAGES[id] || RECIPE_IMAGES["avocado-toast"];
}
