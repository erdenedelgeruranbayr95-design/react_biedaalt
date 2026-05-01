import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Layout } from "@/components/Layout";
import { findArticleById } from "@/data/articles";
import { ARTICLE_IMAGES } from "@/assets/article-images";
import NotFound from "@/pages/not-found";

export default function ArticleDetailPage() {
  const params = useParams();
  const article = findArticleById(params.id ?? "");

  if (!article) return <NotFound />;
  const image = ARTICLE_IMAGES[article.id];

  return (
    <Layout>
      <article className="mx-auto max-w-3xl px-6 py-10">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Нийтлэлийн жагсаалт
        </Link>

        <div className="mt-6">
          <span className="text-sm font-medium uppercase tracking-wide text-primary">
            {article.category}
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>{article.author}</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {article.publishedAt}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readMinutes} минут унших
            </span>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl shadow-md">
          <img
            src={image}
            alt={article.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-5 text-base leading-relaxed text-foreground/85">
          {article.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>
    </Layout>
  );
}
