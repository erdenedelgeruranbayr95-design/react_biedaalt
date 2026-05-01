import { Link } from "wouter";
import { Leaf } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "@/data/site-content";

const COLUMNS = [
  { title: "Бүтээгдэхүүн", key: "product" },
  { title: "Компани", key: "company" },
  { title: "Бүртгэл", key: "account" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-primary">
            <Leaf className="h-5 w-5" strokeWidth={2.25} />
            <span className="font-serif text-xl font-semibold tracking-tight">
              {BRAND.name}
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {BRAND.tagline}
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.key}>
            <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS[col.key].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <p className="text-xs text-muted-foreground">{BRAND.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
