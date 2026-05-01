import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { Heart, Leaf, Target, Users } from "lucide-react";

const VALUES = [
  {
    icon: Heart,
    title: "Эрүүл мэнд",
    description: "Хэрэглэгчийн эрүүл мэндэд таатай мэдээлэл л өгнө.",
  },
  {
    icon: Leaf,
    title: "Байгальд ээлтэй",
    description: "Сэлгэн ашиглах, ургамлын гаралтай орцыг дэмждэг.",
  },
  {
    icon: Target,
    title: "Үр дүнтэй",
    description: "Хүн бүрд хүрч болохуйц жижиг өөрчлөлтөөс эхэлдэг.",
  },
  {
    icon: Users,
    title: "Нийгэмлэг",
    description: "10,000+ хэрэглэгчийн идэвхтэй нэгдэл.",
  },
];

const TEAM = [
  { name: "Б. Сарангэрэл", role: "Тэжээлийн зөвлөх", emoji: "👩‍⚕️" },
  { name: "Д. Нямсүрэн", role: "Спорт зөвлөх", emoji: "🏃‍♂️" },
  { name: "Ц. Энхжаргал", role: "Нийтлэлийн редактор", emoji: "✍️" },
];

export default function AboutPage() {
  return (
    <Layout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            Бидний тухай
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Хүн бүрд хүрэх эрүүл хооллолт
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Эрүүл Хооллолт нь хооллолтын мэдлэгийг хүн бүрд ойлгомжтой,
            ашиглахад хялбар хэлбэрээр хүргэх зорилготой Монголын анхны цогц
            дижитал платформ.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="Үнэт зүйлс"
          title="Бидний баримтлах зарчим"
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-card-foreground">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Манай баг"
            title="Туршлагатай мэргэжилтнүүд"
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEAM.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-4xl">
                  {m.emoji}
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-card-foreground">
                  {m.name}
                </h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
