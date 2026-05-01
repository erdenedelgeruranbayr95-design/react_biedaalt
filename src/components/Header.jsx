import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, LogOut, User } from "lucide-react";
import { AUTH_LINKS, BRAND, NAV_LINKS } from "@/data/site-content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  const isActive = (href) =>
    href === "/" ? location === "/" : location.startsWith(href);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <img src="/react.svg" alt="React logo" className="h-5 w-5" />
          <span className="font-serif text-xl font-semibold tracking-tight">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${isActive(link.href)
                ? "font-medium text-primary"
                : "text-foreground/75 hover:text-primary"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                href={AUTH_LINKS.signIn.href}
                className="hidden text-sm text-foreground/75 transition-colors hover:text-primary md:inline-block"
              >
                {AUTH_LINKS.signIn.label}
              </Link>
              <Link
                href={AUTH_LINKS.signUp.href}
                className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 md:inline-block"
              >
                {AUTH_LINKS.signUp.label}
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/profile"
                className="hidden text-sm text-foreground/75 transition-colors hover:text-primary md:inline-block"
              >
                {user.email}
              </Link>
              <button
                onClick={handleLogout}
                className="hidden rounded-full bg-red-100 px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-200 md:inline-block"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-foreground hover:bg-muted lg:hidden"
            aria-label="Цэс"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${isActive(link.href)
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground/80 hover:bg-muted"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2 border-t border-border/60 pt-3">
              {!user ? (
                <>
                  <Link
                    href={AUTH_LINKS.signIn.href}
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-border px-4 py-2 text-center text-sm"
                  >
                    {AUTH_LINKS.signIn.label}
                  </Link>
                  <Link
                    href={AUTH_LINKS.signUp.href}
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground"
                  >
                    {AUTH_LINKS.signUp.label}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-border px-4 py-2 text-center text-sm"
                  >
                    {user.email}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex-1 rounded-full bg-red-100 px-4 py-2 text-center text-sm font-medium text-red-700 hover:bg-red-200"
                  >
                    Гарах
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
