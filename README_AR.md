# Batch 7 Dentistry — النسخة المنظمة (v2)

كل صفحة في هذا المشروع في ملف مستقل حتى تعدّل أي قسم بسهولة وبدون لمس باقي الموقع!

## الهيكلة الجديدة
- `.gitignore` ← يمنع رفع `node_modules` و `dist` إلى GitHub.
- `src/App.jsx` ← المنسّق الرئيسي (مختصر ونظيف جداً).
- `src/components/` ← الأجزاء المشتركة (`Header.jsx`, `Footer.jsx`, `Logo.jsx`, `Modals.jsx`).
- `src/pages/` ← 12 صفحة مستقلة (`HomePage.jsx`, `AboutPage.jsx`, `CommunityPage.jsx`, `NewsPage.jsx`, `LibraryPage.jsx`, `SkillsPage.jsx`, `ResearchPage.jsx`, `QuizPage.jsx`, `ToothOfWeekPage.jsx`, `EventsPage.jsx`, `GalleryPage.jsx`, `ContactPage.jsx`).
- `src/data/` ← ملفات المحتوى منفصلة عن التصميم (`translations.js`, `news.js`, `library.js`, `skills.js`, `quiz.js`, `tooth.js`, `events.js`, `gallery.js`, `community.js`, `timeline.js`, `images.js`).
- `public/images/` ← الصور الثابتة.
