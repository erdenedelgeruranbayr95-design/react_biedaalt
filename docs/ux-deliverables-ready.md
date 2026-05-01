# UX Deliverables (Ready to Use)

## 1) Product Definition
**Product name:** Эрүүл Хооллолт  
**Type:** Web app (Mobile + Desktop responsive)  
**Core problem:** Завгүй амьдралтай хүмүүс эрүүл хооллолтоо тогтвортой барихад хэцүү байдаг.

**Goal:** Хэрэглэгчид өдөр тутам эрүүл хоол сонгох, төлөвлөх, тооцоолох, суралцах ажлыг нэг газраас хялбар хийх боломж олгох.

---

## 2) Persona (2)

### Persona A — Төгөлдөр (Оюутан)
- **Нас:** 21
- **Мэргэжил:** Их сургуулийн оюутан
- **Төхөөрөмж:** Гар утас (үндсэн), зөөврийн компьютер
- **Зорилго:**
  - Хямд бөгөөд эрүүл хоол идэх
  - Долоо хоногоор хоолоо урьдчилан төлөвлөх
  - Илчлэгээ хянах
- **Pain points:**
  - Ямар хоол хийхээ өдөр бүр шийдэхэд цаг ордог
  - Найдвартай монгол хэл дээрх жор цөөн
  - Орцны шим тэжээлийг тусад нь хайхад төвөгтэй
- **Needs:**
  - Түргэн шүүдэг жорын сан
  - 7 хоногийн бэлэн төлөвлөгөө
  - Хялбар калори тооцоолуур

### Persona B — Номин (Ажилтай ээж)
- **Нас:** 32
- **Мэргэжил:** Маркетингийн менежер
- **Төхөөрөмж:** Ажлын desktop + оройн mobile
- **Зорилго:**
  - Гэр бүлийнхэндээ тэнцвэртэй хоол хийх
  - Хүүхдэд тохирсон зууш, амттан сонгох
  - Шинжлэх ухаанд суурилсан хооллолтын зөвлөгөө авах
- **Pain points:**
  - Цаг бага, алхам ихтэй жор хийх боломжгүй
  - Интернэт дэх мэдээлэл зөрүүтэй
  - Төлөвлөгөөгүйгээс шаардлагагүй худалдан авалт их гардаг
- **Needs:**
  - Хугацаа бага ордог жор
  - Ангилалтай контент (өглөө/өдөр/орой/зууш/амттан)
  - Нийтлэл + хэрэглээний тооцоолол

---

## 3) Problem Statement
Завгүй амьдралын хэв маягтай залуу хэрэглэгчид болон залуу гэр бүлүүд эрүүл хооллолтоо төлөвлөх, тохирох жор сонгох, шим тэжээлээ хянахад төвөгтэй процесс туулж байна. Иймээс тэдэнд нэг цэгийн, ойлгомжтой, хурдан шийдэлтэй дижитал бүтээгдэхүүн хэрэгтэй.

---

## 4) User Journey Map (Primary: “Долоо хоногийн хоол төлөвлөх”)

### Stage 1 — Awareness
- **User action:** Эрүүл хооллолтын хэрэгсэл хайна
- **Thought:** “Нэг дор жор + төлөвлөгөө + тооцоолуур байвал амар юм”
- **Pain:** Олон сайт, салангид мэдээлэл
- **Opportunity:** Нүүр хуудсанд value proposition-оо тод харуулах

### Stage 2 — Explore
- **User action:** Жорын хуудсанд ангиллаар шүүнэ
- **Thought:** “Миний цаг, орцонд тохирох уу?”
- **Pain:** Хэт олон сонголтод төөрөх
- **Opportunity:** Category filter + search + cook time/ккал мэдээлэл

### Stage 3 — Plan
- **User action:** 7 хоногийн меню хараад хоол сонгоно
- **Thought:** “Энэ төлөвлөгөөг баривал цаг хэмнэнэ”
- **Pain:** Өдөр бүр шинэ хоол бодох ачаалал
- **Opportunity:** Урьдчилан бэлдсэн меню + жор руу шууд холбоос

### Stage 4 — Validate
- **User action:** Калори тооцоолуур ашиглана
- **Thought:** “Миний зорилгод таарч байна уу?”
- **Pain:** Тооцоолол төвөгтэй
- **Opportunity:** Хялбар input + шууд үр дүн

### Stage 5 — Trust & Learn
- **User action:** Нийтлэл уншина
- **Thought:** “Энэ арга барил найдвартай юу?”
- **Pain:** Мэдээллийн эх сурвалжийн эргэлзээ
- **Opportunity:** Мэргэжлийн өнгө аяс, ойлгомжтой контент

---

## 5) Information Architecture (Sitemap)

- Home (`/`)
  - Hero
  - Feature overview
  - Quick navigation
- Recipes (`/recipes`)
  - Category filter
  - Search
  - Recipe list
  - Recipe detail (`/recipes/:id`)
- Weekly Menu (`/weekly-menu`)
- Food Bank (`/food-bank`)
  - Search + category
- Calculator (`/calculator`)
- Articles (`/articles`)
  - Article detail (`/articles/:id`)
- About (`/about`)
- Auth
  - Sign In (`/signin`)
  - Sign Up (`/signup`)
- Profile (`/profile`)

---

## 6) User Flow (3)

## Flow A — “New user recipe discovery”
1. Home орно  
2. “Жор үзэх” CTA дарна  
3. Recipes page дээр ангилал сонгоно  
4. Хайлтаар жор нарийсгана  
5. Recipe card сонгоно  
6. Recipe detail дээр орц, алхам үзнэ  

**Success metric:** Жор сонгоод detail хүртэл < 60 сек

## Flow B — “Weekly planning + calorie check”
1. Home → Weekly Menu  
2. Тухайн өдрийн жор сонгоно  
3. Recipe detail-ийг шалгана  
4. Calculator руу шилжинэ  
5. Өгөгдлөө оруулж үр дүн авна  

**Success metric:** 1 session дотор төлөвлөлт + тооцоолол дуусгах

## Flow C — “Authentication to personalization”
1. Header дээрх “Бүртгүүлэх”  
2. Sign Up form бөглөх  
3. Profile page руу орох  
4. Дахин Recipes руу орж сонголтоо үргэлжлүүлэх  

**Success metric:** Бүртгэлийн урсгал тасалдахгүй дуусах

---

## 7) Wireframe Screen List (for Figma low-fi, 8–15)
1. Home
2. Recipes list
3. Recipe detail
4. Weekly menu
5. Food bank
6. Calculator
7. Articles list
8. Article detail
9. Sign in
10. Sign up
11. Profile

---

## 8) High-Fidelity Screen List (for Figma, 10–20)
1. Home (Desktop)
2. Home (Mobile)
3. Recipes list (Desktop)
4. Recipes list (Mobile)
5. Recipe detail (Desktop)
6. Weekly menu
7. Food bank
8. Calculator
9. Articles list
10. Article detail
11. Sign in
12. Sign up
13. Profile

---

## 9) Prototype Scope
**Desktop prototype flow:**
- Home → Recipes → Recipe detail → Weekly menu → Calculator

**Mobile prototype flow:**
- Home → Recipes (filter) → Recipe detail → Sign up

---

## 10) Usability Checklist (Presentation-д хэлэх)
- Navigation ойлгомжтой, 1–2 click дотор гол хэсгүүдэд хүрдэг
- Category + search нь decision fatigue бууруулдаг
- Card дотор key info (цаг, ккал, servings) шууд харагддаг
- Contrast болон текстийн шатлал уншихад ойлгомжтой
- Mobile/Desktop аль алинд consistent component ашигласан
