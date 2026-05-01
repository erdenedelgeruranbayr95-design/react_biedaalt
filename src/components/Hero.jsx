import { Link } from "wouter";
import { ArrowRight, Heart } from "lucide-react";
import { HERO_CONTENT } from "@/data/site-content";
import heroImage from "@/assets/hero-food.png";

export function Hero() {
  const { badge, title, description, primaryCta, secondaryCta, imageBadge } =
    HERO_CONTENT;

  return (
    <section id="home" className="w-full">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-7">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm text-accent-foreground">
            <Heart className="h-3.5 w-3.5 fill-current" />
            {badge}
          </span>

          <h1 className="font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-6xl">
            {title.before}
            <span className="text-primary italic">{title.highlight}</span>
            {title.after}
          </h1>

          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src={heroImage}
              alt="Эрүүл хоол бэлтгэж буй байдал"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-background/95 px-4 py-3 shadow-lg backdrop-blur">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
              <Heart className="h-5 w-5 text-primary" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-foreground">
                {imageBadge.title}
              </div>
              <div className="text-xs text-muted-foreground">
                {imageBadge.subtitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
