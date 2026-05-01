# UI/UX Бие Даалтын Шалгуур Хангасан Төлөв

## 1) Product Scope
- Product: `Эрүүл Хооллолт` (web)
- Core problem: өдөр тутмын эрүүл хооллолтыг хялбар болгох
- Implemented feature set (8):
  1. Жор хайх/шүүх
  2. Жор detail харах
  3. 7 хоногийн меню
  4. Хүнсний сан (шим тэжээл)
  5. Калори/BMI тооцоолуур
  6. Нийтлэл жагсаалт
  7. Нийтлэл detail
  8. Auth flow (нэвтрэх/бүртгүүлэх) + профайл

## 2) Screen Count (High-Fidelity)
- Implemented screens (12):
  - `/` (Home)
  - `/recipes`
  - `/recipes/:id`
  - `/weekly-menu`
  - `/food-bank`
  - `/calculator`
  - `/articles`
  - `/articles/:id`
  - `/about`
  - `/signin`
  - `/signup`
  - `/profile`
- ✅ Requirement: `10–20` screens (хангаж байна)

## 3) Responsive
- Layout classes (`sm/md/lg`) ашигласан
- Mobile + Desktop дээр ажиллана
- Tablet breakpoint (`md`) орсон
- ✅ Requirement: Mobile + Desktop (3–5 responsive screens) — code түвшинд хангаж байна

## 4) Design System (Code Base)
- Colors: Tailwind theme + semantic tokens (`primary`, `muted`, `card`, `border`)
- Typography: headline/body hierarchy ашигласан
- Spacing: 4/8pt ойролцоо spacing scale (`p-2`, `p-4`, `p-6`, `p-8`, etc.)
- Components: button, input, card, navigation, modal/dialog, icon (UI component set бүрэн орсон)
- ✅ Code дээр хангаж байна
- ⛳ Figma дээр тусдаа `Design System` page бэлдэх шаардлагатай

## 5) UX Deliverables (Figma/Report дээр заавал хийх)
- Persona (1–2) — TODO
- Problem Statement — TODO
- User Journey Map — TODO
- Sitemap — TODO
- User Flow diagram (2–3) — TODO
- Wireframe (8–15) — TODO
- Clickable Prototype (Desktop + Mobile) — TODO

## 6) Submission-д оруулах санал болгож буй багц
1. Figma link (Design System + Wireframe + High-Fi + Prototype)
2. Энэ React demo (implemented product behavior)
3. 2–4 хуудсын UX тайлан (Persona, Pain points, competitor analysis)

## 7) Competitor Analysis-д санал болгох бүтээгдэхүүн
- MyFitnessPal
- Yummly
- Eat This Much

## 8) Final Check Before Demo
- [ ] 2 persona бүрэн
- [ ] 3 user flow зураг (Sign up, Recipe discovery, Weekly planning)
- [ ] 10+ high-fi screens Figma дээр export-тэй
- [ ] Prototype-д key interaction ажилладаг
- [ ] Mobile + Desktop prototype тусдаа frame-тэй
- [ ] Color contrast AA шалгасан
