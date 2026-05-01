import { useState } from "react";
import { Link } from "wouter";
import { Leaf, Lock, Mail, User } from "lucide-react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Бүртгэл үүсгэлээ: ${name}`);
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
          Шинэ бүртгэл үүсгэх
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Үнэгүй бөгөөд 1 минутад дуусна
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <FormField
            icon={User}
            type="text"
            label="Нэр"
            value={name}
            onChange={setName}
            placeholder="Таны нэр"
          />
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

          <label className="flex items-start gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="mt-1 rounded border-border" required />
            <span>
              Үйлчилгээний нөхцөл болон нууцлалын бодлогыг зөвшөөрч байна
            </span>
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Бүртгүүлэх
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Бүртгэлтэй юу?{" "}
          <Link href="/signin" className="font-medium text-primary hover:underline">
            Нэвтрэх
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
