import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import {
  MEAL_LABELS,
  totalCaloriesForDay,
  WEEKLY_PLAN,
} from "@/data/weekly-plan";
import { RECIPE_IMAGES } from "@/assets/recipe-images";

const SLOTS = ["breakfast", "lunch", "dinner"];

export default function WeeklyMenuPage() {
  const totalWeek = WEEKLY_PLAN.reduce(
    (sum, day) => sum + totalCaloriesForDay(day),
    0,
  );
  const avgDaily = Math.round(totalWeek / WEEKLY_PLAN.length);

  return (
    <Layout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <SectionHeading
            eyebrow="7 хоногийн меню"
            title="Долоо хоногийн төлөвлөгөө"
            description="Тэнцвэртэй хоолны өдөр бүрийн меню — шинэ долоо хоногоо амжилттай эхлүүлээрэй."
          />
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-card px-4 py-2 shadow-sm">
            <span className="text-sm text-muted-foreground">
              Дундаж өдөрт:
            </span>
            <span className="font-serif text-lg font-semibold text-primary">
              {avgDaily} ккал
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {WEEKLY_PLAN.map((day) => {
            const total = totalCaloriesForDay(day);
            return (
              <div
                key={day.day}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-card-foreground">
                    {day.day}
                  </h3>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs text-accent-foreground">
                    {total} ккал
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {SLOTS.map((slot) => {
                    const meal = day.meals[slot];
                    const image = RECIPE_IMAGES[meal.recipeId];
                    return (
                      <Link
                        key={slot}
                        href={`/recipes/${meal.recipeId}`}
                        className="group flex items-center gap-3 rounded-xl border border-border bg-background/50 p-2 transition-colors hover:border-primary"
                      >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={image}
                            alt={meal.title}
                            className="h-full w-full object-cover transition-transform group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                            {MEAL_LABELS[slot]}
                          </div>
                          <div className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                            {meal.title}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {meal.calories} ккал
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
