import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { ArticleCard } from "@/components/ArticleCard";
import { ARTICLES } from "@/data/articles";

export default function ArticlesPage() {
  return (
    <Layout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <SectionHeading
            eyebrow="Нийтлэл"
            title="Эрүүл мэндийн зөвлөгөө"
            description="Тэжээлийн мэргэжилтнүүдийн бичсэн нийтлэлүүд."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
