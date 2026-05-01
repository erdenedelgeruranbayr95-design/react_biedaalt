import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Leaf, Lock, Mail } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [, navigate] = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Simple validation
    if (!email || !password) {
      setError("И-мэйл болон нууц үг оруулна уу");
      return;
    }

    if (password.length < 6) {
      setError("Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой");
      return;
    }

    // Store user in localStorage
    localStorage.setItem("currentUser", JSON.stringify({ email }));

    // Redirect to home
    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-sm">
        <Link href="/" className="flex items-center justify-center gap-2 text-primary">
          <Leaf className="h-6 w-6" strokeWidth={2.25} />
          <span className="font-serif text-2xl font-semibold tracking-tight">
            Эрүүл Хооллолт
          </span>
        </Link>

        <h1 className="mt-6 text-center font-serif text-2xl font-semibold text-card-foreground">
          Тавтай морилно уу
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Бүртгэлдээ нэвтэрнэ үү
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
              {error}
            </div>
          )}
          <FormField
            icon={Mail}
            type="email"
            label="И-мэйл"
            value={email}
            onChange={setEmail}
            placeholder="example@email.com"
          />
          <FormField
            icon={Lock}
            type="password"
            label="Нууц үг"
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted-foreground">
              <input type="checkbox" className="rounded border-border" />
              Сануулах
            </label>
            <a href="#" className="text-primary hover:underline">
              Нууц үг мартсан?
            </a>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Нэвтрэх
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Бүртгэлгүй юу?{" "}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            Бүртгүүлэх
          </Link>
        </p>
      </div>
    </div>
  );
}

function FormField({
  icon: Icon,
  type,
  label,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
        />
      </div>
    </div>
  );
}
