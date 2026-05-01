import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { FoodCard } from "@/components/FoodCard";
import {
  filterFoods,
  FOOD_CATEGORIES,
} from "@/data/foods";

const FILTERS = ["Бүгд", ...FOOD_CATEGORIES];

export default function FoodBankPage() {
  const [filter, setFilter] = useState("Бүгд");
  const [query, setQuery] = useState("");

  const foods = useMemo(() => filterFoods(filter, query), [filter, query]);

  return (
    <Layout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <SectionHeading
            eyebrow="Хүнсний сан"
            title="Хүнсний бүтээгдэхүүний шим тэжээл"
            description="Жимс, ногоо, уураг гэх мэт бүтээгдэхүүний илчлэг, шим тэжээлийг хайгаарай."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Хүнс хайх..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground hover:bg-muted"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((f) => (
            <FoodCard key={f.id} food={f} />
          ))}
        </div>

        {foods.length === 0 ? (
          <div className="mt-16 text-center text-muted-foreground">
            Хайлтад тохирох бүтээгдэхүүн олдсонгүй.
          </div>
        ) : null}
      </section>
    </Layout>
  );
}
