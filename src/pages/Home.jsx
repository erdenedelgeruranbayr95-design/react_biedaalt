import { Link } from "wouter";
import {
  ArrowRight,
  Utensils,
  Calendar,
  Calculator as CalcIcon,
  BookOpen,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { RecipeCard } from "@/components/RecipeCard";
import { ArticleCard } from "@/components/ArticleCard";
import { HOME_FEATURES, HOME_STATS } from "@/data/site-content";
import { RECIPES } from "@/data/recipes";
import { ARTICLES } from "@/data/articles";

const ICONS = {
  Utensils,
  Calendar,
  Calculator: CalcIcon,
  BookOpen,
};

export default function HomePage() {
  const featuredRecipes = RECIPES.slice(0, 3);
  const latestArticles = ARTICLES.slice(0, 3);

  return (
    <Layout>
      <Hero />

      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {HOME_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl font-semibold text-primary md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="Боломжууд"
          title="Эрүүл амьдрахад туслах хэрэгслүүд"
          description="Жорын сан, долоо хоногийн төлөвлөгөө, тооцоолуур — нэг дороос."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HOME_FEATURES.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-card-foreground">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Шинэ жорууд"
            title="Өнөөдрийн санал болгох"
            description="Хүн бүрд тохирсон амттай эрүүл жорууд."
          />
          <Link
            href="/recipes"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2"
          >
            Бүх жор үзэх
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRecipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Нийтлэл"
              title="Сүүлийн үеийн зөвлөгөө"
              description="Мэргэжилтнүүдийн бичсэн эрүүл хооллолтын мэдээлэл."
            />
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2"
            >
              Бүх нийтлэл
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="overflow-hidden rounded-3xl bg-primary px-8 py-12 text-primary-foreground md:px-16 md:py-16">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
                Өнөөдөр л эрүүл амьдралын гараагаа эхлүүл
              </h2>
              <p className="mt-3 text-base text-primary-foreground/80">
                Үнэ төлбөргүй бүртгүүлж жор, меню, тооцоолуурыг бүрэн ашиглаарай.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/signup"
                className="rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background/90"
              >
                Үнэгүй бүртгүүлэх
              </Link>
              <Link
                href="/recipes"
                className="rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Жор үзэх
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
