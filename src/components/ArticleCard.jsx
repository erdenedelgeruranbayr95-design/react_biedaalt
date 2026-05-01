import { Link } from "wouter";
import { Clock } from "lucide-react";
import { ARTICLE_IMAGES } from "@/assets/article-images";

export function ArticleCard({ article }) {
  const image = ARTICLE_IMAGES[article.id];

  return (
    <Link
      href={`/articles/${article.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          src={image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-primary">
          {article.category}
        </span>
        <h3 className="font-serif text-lg font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary">
          {article.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted-foreground">
          <span>{article.author}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readMinutes} мин
          </span>
        </div>
      </div>
    </Link>
  );
}
