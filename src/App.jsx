import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Compass, Image as ImageIcon, Mail, Microscope, Sparkles, Users } from 'lucide-react';

// Data
import { T } from './data/translations';
import { NEWS_ARTICLES } from './data/news';
import { LIBRARY_RESOURCES } from './data/library';
import { SKILLS_GUIDES } from './data/skills';
import { QUIZ_QUESTIONS } from './data/quiz';
import { TOOTH_OF_WEEK_LIST } from './data/tooth';
import { EVENTS_LIST } from './data/events';
import { GALLERY_ITEMS } from './data/gallery';

// Shared Components
import Header from './components/Header';
import Footer from './components/Footer';
import Modals from './components/Modals';

// Pages (each page lives in its own file!)
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CommunityPage from './pages/CommunityPage';
import NewsPage from './pages/NewsPage';
import LibraryPage from './pages/LibraryPage';
import SkillsPage from './pages/SkillsPage';
import ResearchPage from './pages/ResearchPage';
import QuizPage from './pages/QuizPage';
import ToothOfWeekPage from './pages/ToothOfWeekPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [lang, setLang] = useState('ar');
  const [page, setPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Page states
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [newsFilter, setNewsFilter] = useState('All');
  const [libSearch, setLibSearch] = useState('');
  const [libYear, setLibYear] = useState('All');
  const [libType, setLibType] = useState('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [activeResource, setActiveResource] = useState(null);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('b7_saved_resources');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [activeSkill, setActiveSkill] = useState(null);
  const [quizSubject, setQuizSubject] = useState('All');
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizReviewMode, setQuizReviewMode] = useState(false);
  const [selectedToothId, setSelectedToothId] = useState('t16');
  const [showToothAnswer, setShowToothAnswer] = useState(false);
  const [eventFilter, setEventFilter] = useState('All');
  const [savedEvents, setSavedEvents] = useState([]);
  const [activeEvent, setActiveEvent] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [contactTab, setContactTab] = useState('general');
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });

  const isAr = lang === 'ar';
  const t = T[lang];
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    try {
      document.documentElement.dir = isAr ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    } catch {
      // safe ignore
    }
  }, [isAr, lang]);

  useEffect(() => {
    try {
      localStorage.setItem('b7_saved_resources', JSON.stringify(savedIds));
    } catch {
      // safe ignore
    }
  }, [savedIds]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3200);
  };

  const navigate = (target) => {
    setPage(target);
    setActiveArticleId(null);
    setMobileMenuOpen(false);
    setMoreMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaveResource = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists
          ? isAr ? 'تمت إزالة المورد من المحفوظات' : 'Removed from saved resources'
          : isAr ? 'تم حفظ المورد في قائمة المراجعة' : 'Saved to your study list'
      );
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const toggleSaveEvent = (id) => {
    setSavedEvents((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists
          ? isAr ? 'تم إلغاء حفظ الفعالية' : 'Event reminder removed'
          : isAr ? 'تمت إضافة الفعالية إلى اهتماماتك' : 'Event added to your reminders'
      );
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const filteredQuiz = useMemo(
    () => (quizSubject === 'All' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.subject === quizSubject)),
    [quizSubject]
  );

  const resetQuiz = (newSubject = quizSubject) => {
    setQuizSubject(newSubject);
    setQuizIdx(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizReviewMode(false);
  };

  const quizScore = useMemo(() => {
    let correct = 0;
    filteredQuiz.forEach((q) => {
      if (quizAnswers[q.id] === q.answer) correct += 1;
    });
    return correct;
  }, [filteredQuiz, quizAnswers]);

  const filteredLibrary = useMemo(() => {
    return LIBRARY_RESOURCES.filter((r) => {
      if (showSavedOnly && !savedIds.includes(r.id)) return false;
      if (libYear !== 'All' && r.year !== libYear) return false;
      if (libType !== 'All' && r.type !== libType) return false;
      if (libSearch.trim()) {
        const q = libSearch.toLowerCase();
        const hay = `${r.titleEn} ${r.titleAr} ${r.subject} ${r.subjectAr} ${r.descEn} ${r.descAr}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [libYear, libType, libSearch, showSavedOnly, savedIds]);

  const filteredNews = useMemo(
    () => (newsFilter === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((n) => n.category === newsFilter)),
    [newsFilter]
  );

  const filteredEvents = useMemo(
    () => (eventFilter === 'All' ? EVENTS_LIST : EVENTS_LIST.filter((e) => e.category === eventFilter)),
    [eventFilter]
  );

  const filteredGallery = useMemo(
    () => (galleryFilter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === galleryFilter)),
    [galleryFilter]
  );

  const globalSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    NEWS_ARTICLES.forEach((a) => {
      if (`${a.titleEn} ${a.titleAr} ${a.category} ${a.categoryAr}`.toLowerCase().includes(q)) {
        results.push({ type: isAr ? 'خبر علمي' : 'News', label: isAr ? a.titleAr : a.titleEn, action: () => { setPage('news'); setActiveArticleId(a.id); setSearchOpen(false); } });
      }
    });
    LIBRARY_RESOURCES.forEach((r) => {
      if (`${r.titleEn} ${r.titleAr} ${r.subject} ${r.subjectAr}`.toLowerCase().includes(q)) {
        results.push({ type: isAr ? 'المكتبة' : 'Library', label: isAr ? r.titleAr : r.titleEn, action: () => { setPage('library'); setActiveResource(r); setSearchOpen(false); } });
      }
    });
    SKILLS_GUIDES.forEach((s) => {
      if (`${s.titleEn} ${s.titleAr}`.toLowerCase().includes(q)) {
        results.push({ type: isAr ? 'مهارة عملية' : 'Skill', label: isAr ? s.titleAr : s.titleEn, action: () => { setPage('skills'); setActiveSkill(s); setSearchOpen(false); } });
      }
    });
    EVENTS_LIST.forEach((e) => {
      if (`${e.titleEn} ${e.titleAr}`.toLowerCase().includes(q)) {
        results.push({ type: isAr ? 'فعالية' : 'Event', label: isAr ? e.titleAr : e.titleEn, action: () => { setPage('events'); setActiveEvent(e); setSearchOpen(false); } });
      }
    });
    return results;
  }, [searchQuery, isAr]);

  const activeTooth = TOOTH_OF_WEEK_LIST.find((x) => x.id === selectedToothId) || TOOTH_OF_WEEK_LIST[0];
  const activeArticle = NEWS_ARTICLES.find((a) => a.id === activeArticleId);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      showToast(t.contact.error);
      return;
    }
    showToast(t.contact.success);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  const primaryNav = [
    { id: 'home', label: t.nav.home },
    { id: 'library', label: t.nav.library },
    { id: 'skills', label: t.nav.skills },
    { id: 'news', label: t.nav.news },
    { id: 'quiz', label: t.nav.quiz },
  ];

  const secondaryNav = [
    { id: 'about', label: t.nav.about, icon: Compass },
    { id: 'community', label: t.nav.community, icon: Users },
    { id: 'research', label: t.nav.research, icon: Microscope },
    { id: 'tooth', label: t.nav.tooth, icon: Sparkles },
    { id: 'events', label: t.nav.events, icon: Calendar },
    { id: 'gallery', label: t.nav.gallery, icon: ImageIcon },
    { id: 'contact', label: t.nav.contact, icon: Mail },
  ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F3F8FC] text-[#0B2B45] selection:bg-[#16A6A1]/20 selection:text-[#0B2B45]"
      style={{ fontFamily: isAr ? "'Cairo', 'Inter', system-ui, sans-serif" : "'Inter', 'Cairo', system-ui, sans-serif" }}
    >
      <Header
        isAr={isAr}
        lang={lang}
        setLang={setLang}
        t={t}
        page={page}
        navigate={navigate}
        primaryNav={primaryNav}
        secondaryNav={secondaryNav}
        moreMenuOpen={moreMenuOpen}
        setMoreMenuOpen={setMoreMenuOpen}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        setSearchOpen={setSearchOpen}
      />

      <main onClick={() => moreMenuOpen && setMoreMenuOpen(false)}>
        {page === 'home' && (
          <HomePage
            isAr={isAr}
            t={t}
            DirArrow={DirArrow}
            navigate={navigate}
            setPage={setPage}
            setActiveArticleId={setActiveArticleId}
            setActiveResource={setActiveResource}
            setActiveSkill={setActiveSkill}
            setActiveEvent={setActiveEvent}
          />
        )}
        {page === 'about' && <AboutPage isAr={isAr} t={t} />}
        {page === 'community' && <CommunityPage isAr={isAr} t={t} />}
        {page === 'news' && (
          <NewsPage
            isAr={isAr}
            t={t}
            DirArrow={DirArrow}
            activeArticle={activeArticle}
            setActiveArticleId={setActiveArticleId}
            newsFilter={newsFilter}
            setNewsFilter={setNewsFilter}
            filteredNews={filteredNews}
          />
        )}
        {page === 'library' && (
          <LibraryPage
            isAr={isAr}
            t={t}
            libSearch={libSearch}
            setLibSearch={setLibSearch}
            libYear={libYear}
            setLibYear={setLibYear}
            libType={libType}
            setLibType={setLibType}
            showSavedOnly={showSavedOnly}
            setShowSavedOnly={setShowSavedOnly}
            savedIds={savedIds}
            filteredLibrary={filteredLibrary}
            toggleSaveResource={toggleSaveResource}
            setActiveResource={setActiveResource}
          />
        )}
        {page === 'skills' && <SkillsPage isAr={isAr} t={t} setActiveSkill={setActiveSkill} />}
        {page === 'research' && <ResearchPage isAr={isAr} t={t} />}
        {page === 'quiz' && (
          <QuizPage
            isAr={isAr}
            t={t}
            quizSubject={quizSubject}
            resetQuiz={resetQuiz}
            filteredQuiz={filteredQuiz}
            quizIdx={quizIdx}
            setQuizIdx={setQuizIdx}
            quizAnswers={quizAnswers}
            setQuizAnswers={setQuizAnswers}
            quizSubmitted={quizSubmitted}
            setQuizSubmitted={setQuizSubmitted}
            quizScore={quizScore}
            quizReviewMode={quizReviewMode}
            setQuizReviewMode={setQuizReviewMode}
          />
        )}
        {page === 'tooth' && (
          <ToothOfWeekPage
            isAr={isAr}
            t={t}
            selectedToothId={selectedToothId}
            setSelectedToothId={setSelectedToothId}
            activeTooth={activeTooth}
            showToothAnswer={showToothAnswer}
            setShowToothAnswer={setShowToothAnswer}
          />
        )}
        {page === 'events' && (
          <EventsPage
            isAr={isAr}
            t={t}
            eventFilter={eventFilter}
            setEventFilter={setEventFilter}
            filteredEvents={filteredEvents}
            savedEvents={savedEvents}
            toggleSaveEvent={toggleSaveEvent}
            setActiveEvent={setActiveEvent}
          />
        )}
        {page === 'gallery' && (
          <GalleryPage
            isAr={isAr}
            t={t}
            galleryFilter={galleryFilter}
            setGalleryFilter={setGalleryFilter}
            filteredGallery={filteredGallery}
            setLightboxIdx={setLightboxIdx}
          />
        )}
        {page === 'contact' && (
          <ContactPage
            t={t}
            contactTab={contactTab}
            setContactTab={setContactTab}
            formState={formState}
            setFormState={setFormState}
            handleContactSubmit={handleContactSubmit}
          />
        )}
      </main>

      <Footer t={t} navigate={navigate} />

      <Modals
        isAr={isAr}
        t={t}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        globalSearchResults={globalSearchResults}
        activeResource={activeResource}
        setActiveResource={setActiveResource}
        savedIds={savedIds}
        toggleSaveResource={toggleSaveResource}
        activeSkill={activeSkill}
        setActiveSkill={setActiveSkill}
        activeEvent={activeEvent}
        setActiveEvent={setActiveEvent}
        savedEvents={savedEvents}
        toggleSaveEvent={toggleSaveEvent}
        lightboxIdx={lightboxIdx}
        setLightboxIdx={setLightboxIdx}
        filteredGallery={filteredGallery}
        toast={toast}
      />
    </div>
  );
}
