import { Layout } from "@/components/Layout";
import { RecipeCard } from "@/components/RecipeCard";
import { Settings, Heart, Award } from "lucide-react";
import { RECIPES } from "@/data/recipes";

const SAVED_RECIPE_IDS = ["avocado-toast", "buddha-bowl", "smoothie-bowl"];

const STATS = [
  { icon: Heart, label: "Хадгалсан жор", value: "12" },
  { icon: Award, label: "Идэвхийн оноо", value: "385" },
  { icon: Settings, label: "Идэвхтэй өдөр", value: "47" },
];

export default function ProfilePage() {
  const savedRecipes = RECIPES.filter((r) => SAVED_RECIPE_IDS.includes(r.id));

  return (
    <Layout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl text-primary-foreground">
              👤
            </div>
            <div>
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
                Сайн уу, Энхжаргал!
              </h1>
              <p className="text-sm text-muted-foreground">
                example@email.com · 2026 онд нэгдсэн
              </p>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-5 py-2.5 text-sm transition-colors hover:bg-muted"
          >
            <Settings className="h-4 w-4" />
            Тохиргоо
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {STATS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif text-2xl font-semibold text-card-foreground">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <h2 className="font-serif text-2xl font-semibold text-foreground">
          Хадгалсан жорууд
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedRecipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
