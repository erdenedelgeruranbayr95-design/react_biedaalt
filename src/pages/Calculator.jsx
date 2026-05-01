import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ACTIVITY_OPTIONS,
  GOAL_OPTIONS,
  useCalorieCalculator,
} from "@/hooks/useCalorieCalculator";

export default function CalculatorPage() {
  const { input, update, result, calculate, reset } = useCalorieCalculator();

  return (
    <Layout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <SectionHeading
            eyebrow="Тооцоолуур"
            title="Илчлэг ба BMI тооцоолуур"
            description="Өөрийн зорилгод тохирсон өдөр тутмын илчлэг ба макроны хэмжээг тооцоолоорой."
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[5fr_4fr]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
          className="space-y-5 rounded-3xl border border-border bg-card p-8"
        >
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Мэдээллээ оруулна уу
          </h2>

          <div>
            <label className="mb-1.5 block text-sm font-medium">Хүйс</label>
            <div className="grid grid-cols-2 gap-2">
              {["female", "male"].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => update("gender", g)}
                  className={`rounded-full px-4 py-2.5 text-sm transition-colors ${
                    input.gender === g
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {g === "female" ? "Эмэгтэй" : "Эрэгтэй"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <NumberField
              label="Нас"
              value={input.age}
              onChange={(v) => update("age", v)}
              min={10}
              max={100}
            />
            <NumberField
              label="Өндөр (см)"
              value={input.height}
              onChange={(v) => update("height", v)}
              min={100}
              max={230}
            />
            <NumberField
              label="Жин (кг)"
              value={input.weight}
              onChange={(v) => update("weight", v)}
              min={30}
              max={250}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">
              Идэвхийн түвшин
            </label>
            <select
              value={input.activity}
              onChange={(e) => update("activity", e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            >
              {ACTIVITY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">Зорилго</label>
            <div className="grid grid-cols-3 gap-2">
              {GOAL_OPTIONS.map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => update("goal", g.value)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    input.goal === g.value
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Тооцоолох
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-border px-6 py-3 text-sm transition-colors hover:bg-muted"
            >
              Цэвэрлэх
            </button>
          </div>
        </form>

        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Үр дүн
          </h2>

          {result ? (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
                <div className="text-sm opacity-90">Зорилгод хүрэх илчлэг</div>
                <div className="mt-1 font-serif text-4xl font-semibold">
                  {result.targetCalories.toLocaleString()} ккал
                </div>
                <div className="mt-1 text-xs opacity-80">өдөр тутамд</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ResultBox label="BMR" value={`${result.bmr} ккал`} />
                <ResultBox label="TDEE" value={`${result.tdee} ккал`} />
                <ResultBox label="BMI" value={`${result.bmi}`} />
                <ResultBox label="Ангилал" value={result.bmiLabel} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">Макро задаргаа</h3>
                <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                  <MacroBox label="Уураг" value={`${result.protein}г`} pct="30%" />
                  <MacroBox label="Нүүрс ус" value={`${result.carbs}г`} pct="40%" />
                  <MacroBox label="Өөх тос" value={`${result.fat}г`} pct="30%" />
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center text-muted-foreground">
              <span className="text-5xl">🧮</span>
              <p className="text-sm">
                Мэдээллээ бөглөөд "Тооцоолох" товч дарна уу.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}

function ResultBox({ label, value }) {
  return (
    <div className="rounded-xl bg-muted/50 p-4">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 font-serif text-lg font-semibold text-foreground">
        {value}
      </div>
    </div>
  );
}

function MacroBox({
  label,
  value,
  pct,
}) {
  return (
    <div className="rounded-xl border border-border p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-serif text-lg font-semibold text-primary">
        {value}
      </div>
      <div className="text-[10px] text-muted-foreground">{pct}</div>
    </div>
  );
}
