import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Flame, Users, Heart } from "lucide-react";
import { Layout } from "@/components/Layout";
import { findRecipeById } from "@/data/recipes";
import { getRecipeImage } from "@/assets/recipe-images";
import NotFound from "@/pages/not-found";

export default function RecipeDetailPage() {
  const params = useParams();
  const recipe = findRecipeById(params.id ?? "");

  if (!recipe) return <NotFound />;
  const image = getRecipeImage(recipe.id);

  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Жорын жагсаалт
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-md">
            <img
              src={image}
              alt={recipe.title}
              className="aspect-square h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              {recipe.category}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground">
              {recipe.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {recipe.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <Stat icon={Clock} label="Хугацаа" value={`${recipe.cookMinutes} мин`} />
              <Stat icon={Flame} label="Илчлэг" value={`${recipe.calories} ккал`} />
              <Stat icon={Users} label="Хэмжээ" value={`${recipe.servings} хүн`} />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {recipe.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-muted px-3 py-1 text-xs text-foreground/75"
                >
                  {t}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Heart className="h-4 w-4" />
              Хадгалах
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_2fr]">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Орц
            </h2>
            <ul className="mt-4 space-y-2.5">
              {recipe.ingredients.map((ing) => (
                <li
                  key={ing}
                  className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {ing}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-muted/50 p-5">
              <h3 className="font-serif text-base font-semibold text-foreground">
                Шим тэжээлийн утга
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <NutrientRow label="Уураг" value={`${recipe.nutrition.protein}г`} />
                <NutrientRow label="Нүүрс ус" value={`${recipe.nutrition.carbs}г`} />
                <NutrientRow label="Өөх тос" value={`${recipe.nutrition.fat}г`} />
                <NutrientRow label="Утаслаг" value={`${recipe.nutrition.fiber}г`} />
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Бэлдэх алхам
            </h2>
            <ol className="mt-4 space-y-4">
              {recipe.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex gap-4 rounded-xl border border-border bg-card p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-sm font-semibold text-primary-foreground">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </Layout>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-3 text-center">
      <Icon className="mx-auto h-4 w-4 text-primary" />
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}

function NutrientRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}
