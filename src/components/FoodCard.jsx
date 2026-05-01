export function FoodCard({ food }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{food.emoji}</span>
          <div>
            <h3 className="font-serif text-lg font-semibold text-card-foreground">
              {food.name}
            </h3>
            <span className="text-xs text-muted-foreground">{food.category}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="font-serif text-lg font-semibold text-primary">
            {food.caloriesPer100g}
          </div>
          <div className="text-xs text-muted-foreground">ккал / 100гр</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 text-center">
        <NutrientCell label="Уураг" value={`${food.protein}г`} />
        <NutrientCell label="Нүүрс ус" value={`${food.carbs}г`} />
        <NutrientCell label="Өөх тос" value={`${food.fat}г`} />
        <NutrientCell label="Утаслаг" value={`${food.fiber}г`} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {food.benefits.map((b) => (
          <span
            key={b}
            className="rounded-full bg-accent px-2.5 py-0.5 text-xs text-accent-foreground"
          >
            {b}
          </span>
        ))}
      </div>
    </article>
  );
}

function NutrientCell({ label, value }) {
  return (
    <div className="rounded-lg bg-muted/60 px-2 py-1.5">
      <div className="text-sm font-semibold text-foreground">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}
