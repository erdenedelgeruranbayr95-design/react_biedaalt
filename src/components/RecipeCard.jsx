import { Link } from "wouter";
import { Clock, Flame, Users } from "lucide-react";
import { getRecipeImage } from "@/assets/recipe-images";

export function RecipeCard({ recipe }) {
  const image = getRecipeImage(recipe.id);

  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/95 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
          {recipe.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-serif text-xl font-semibold text-card-foreground transition-colors group-hover:text-primary">
          {recipe.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {recipe.description}
        </p>
        <div className="mt-auto flex items-center gap-4 pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {recipe.cookMinutes} мин
          </span>
          <span className="flex items-center gap-1">
            <Flame className="h-3.5 w-3.5" />
            {recipe.calories} ккал
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {recipe.servings} хүн
          </span>
        </div>
      </div>
    </Link>
  );
}
