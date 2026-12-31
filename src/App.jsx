import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Layers,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Newspaper,
  Search,
  Send,
  Sparkles,
  Star,
  Stethoscope,
  Users,
  X,
  XCircle,
  Bookmark,
  BookmarkCheck,
  Award,
  Lightbulb,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Info,
  Building2,
} from 'lucide-react';

// ============================================================================
// IMAGE ASSETS (Replaced with base64 data URIs automatically in Canvas build)
// ============================================================================
const IMAGES = {
  hero: '/images/hero-tooth.jpg',
  digital: '/images/digital-dentistry.jpg',
  carving: '/images/wax-carving.jpg',
};

// ============================================================================
// BILINGUAL UI DICTIONARY (Arabic RTL & English LTR)
// ============================================================================
const T = {
  ar: {
    brand: 'Batch 7 Dentistry',
    brandSub: 'كلية طب الأسنان • جامعة كردفان',
    slogan: 'دفعة واحدة، رحلة واحدة، ومستقبل مليء بالابتسامات.',
    sloganEn: 'One Batch. One Journey. A Future of Smiles.',
    nav: {
      home: 'الرئيسية',
      library: 'المكتبة',
      skills: 'المهارات',
      news: 'الأخبار',
      quiz: 'الاختبارات',
      more: 'المزيد',
      about: 'قصتنا ورحلتنا',
      community: 'المجتمع',
      research: 'البحث العلمي',
      tooth: 'سن الأسبوع',
      events: 'الفعاليات',
      gallery: 'المعرض',
      contact: 'تواصل ومساهمات',
    },
    hero: {
      badge: 'المنصة الأكاديمية لطلاب طب الأسنان • جامعة كردفان',
      title: 'نرتقي بتعليم طب الأسنان في مجتمع واحد متكامل',
      desc: 'منصة علمية ومجتمع طلابي أسسته الدفعة السابعة بكلية طب الأسنان، جامعة كردفان — تجمع بين المعرفة الحديثة، المكتبة الرقمية، المهارات العملية، البحث العلمي، وذكرياتنا الجامعية.',
      ctaPrimary: 'استكشف طب الأسنان',
      ctaSecondary: 'اكتشف رحلتنا',
    },
    stats: {
      hubs: 'أقسام تعليمية',
      resources: 'مورد علمي ومذكرة',
      questions: 'سؤال تفاعلي',
      memories: 'محطة وذكرى جامعية',
    },
    common: {
      viewAll: 'عرض الكل',
      readMore: 'اقرأ المزيد',
      back: 'العودة',
      search: 'ابحث في المنصة...',
      searchPlaceholder: 'ابحث عن مقال، محاضرة، مهارة، فعالية...',
      close: 'إغلاق',
      all: 'الكل',
      saved: 'تم الحفظ',
      save: 'حفظ',
      sampleNote: 'محتوى تجريبي تعليمي — جاهز للتحديث بمواد الدفعة الحقيقية',
      filterBy: 'تصفية حسب',
      resetFilters: 'إعادة ضبط',
      noResults: 'لا توجد نتائج مطابقة للبحث الحالي.',
    },
    sections: {
      welcomeTitle: 'مرحباً بكم في Batch 7 Dentistry',
      welcomeDesc: 'صُممت هذه المنصة لتكون مرجعاً أكاديمياً ومجتمعاً ملهماً يتجاوز حدود دفعة واحدة، ويخدم كل طالب طب أسنان يسعى للتعلم العملي والفهم العميق.',
      featuredNews: 'أحدث أخبار طب الأسنان',
      featuredLib: 'مختارات المكتبة الرقمية',
      skillsTitle: 'المهارات العملية والتطبيق السريري',
      researchTitle: 'البحث العلمي والابتكار الرقمي',
      quizTitle: 'اختبر معلوماتك السريرية',
      quizDesc: 'اختبارات تفاعلية سريعة مقسمة حسب المادة مع شرح علمي فوري لكل إجابة.',
      toothTitle: 'سن الأسبوع',
      eventsTitle: 'الفعاليات والإعلانات الأكاديمية',
      galleryTitle: 'معرض الدفعة والذكريات',
      finalCtaTitle: 'هل لديك ملخص، مقال، أو فكرة تخدم زملاءك؟',
      finalCtaDesc: 'ساهم معنا في بناء أكبر محتوى طلابي منظم لكلية طب الأسنان بجامعة كردفان.',
      finalCtaBtn: 'شارك بمساهمتك الآن',
    },
    about: {
      title: 'عن الدفعة السابعة — رحلتنا',
      subtitle: 'من أول محاضرة في التشريح وحتى العيادات السريرية وابتسامة التخرج.',
      whoWeAre: 'من نحن؟',
      whoWeAreText: 'نحن طلاب الدفعة السابعة (Batch 7) بكلية طب الأسنان في جامعة كردفان، السودان. جمعنا شغف المهنة وحب التعاون لبناء منصة علمية تحفظ مجهودنا وتفيد الأجيال القادمة من طلاب طب الأسنان.',
      vision: 'رؤيتنا',
      visionText: 'أن نصبح مرجعاً رقمياً عربياً وإنجليزياً ملهماً لطلاب طب الأسنان، يجمع بين الرصانة الأكاديمية وتجربة التعلم الحديثة.',
      mission: 'رسالتنا',
      missionText: 'تنظيم المصادر الدراسية، تبسيط المهارات العملية والمخبرية، تشجيع البحث العلمي، وتوثيق مسيرة الدفعة بروح جامعية راقية.',
      valuesTitle: 'قيمنا الأساسية',
      timelineTitle: 'خط زمني لرحلتنا الأكاديمية',
    },
    library: {
      title: 'المكتبة الرقمية لطب الأسنان',
      subtitle: 'محاضرات، ملخصات، مراجع، وأدلة عملية منظمة حسب السنة والمادة والنوع.',
      year: 'السنة الدراسية',
      subject: 'المادة',
      type: 'نوع المورد',
      savedOnly: 'المحفوظات فقط',
      openResource: 'معاينة المورد',
      downloadInfo: 'ملاحظة: في النسخة الكاملة يمكنك ربط هذا الزر برابط Google Drive أو ملف PDF مباشر.',
    },
    skills: {
      title: 'المهارات العملية والتدريب المخبري',
      subtitle: 'أدلة مصوّرة خطوة بخطوة لنحت الأسنان، الأدوات السريرية، ومهارات المعمل.',
      openGuide: 'عرض الدليل الكامل',
      objectives: 'أهداف التعلم',
      tools: 'الأدوات والمواد المطلوبة',
      steps: 'الخطوات العملية',
      mistakes: 'أخطاء شائعة يجب تجنبها',
      tips: 'نصائح ذهبية من المعمل',
    },
    quiz: {
      title: 'الاختبار التفاعلي لطب الأسنان',
      subtitle: 'اختر المادة، أجب على الأسئلة، واحصل على تقييمك الفوري مع الشرح العلمي.',
      subjectLabel: 'المجال العلمي',
      question: 'سؤال',
      of: 'من',
      prev: 'السابق',
      next: 'التالي',
      submit: 'اعتماد الإجابات وعرض النتيجة',
      scoreTitle: 'نتيجتك النهائية',
      review: 'مراجعة الإجابات والشرح',
      retry: 'إعادة الاختبار',
      explanation: 'الشرح العلمي',
      correct: 'إجابة صحيحة',
      incorrect: 'إجابة غير صحيحة',
      unanswered: 'لم تتم الإجابة',
      answeredCount: 'تمت الإجابة على',
    },
    tooth: {
      title: 'سن الأسبوع التفاعلي',
      subtitle: 'عرض تشريحي مميز لأهم الأسنان وأكثرها تكراراً في الامتحانات والعيادات.',
      notation: 'الترقيم (FDI / Universal)',
      roots: 'عدد الجذور',
      canals: 'القنوات الجذرية الشائعة',
      surfaces: 'الأسطح والملامح المميزة',
      facts: 'حقائق وملاحظات سريرية',
      quickCheck: 'سؤال سريع للتثبيت',
    },
    contact: {
      title: 'التواصل والمساهمات',
      subtitle: 'شارك بمقال علمي، اقترح مصدراً للمكتبة، أو تواصل مع فريق إدارة المنصة.',
      tabs: {
        general: 'تواصل عام',
        article: 'إرسال مقال علمي',
        resource: 'اقتراح مورد تعليمي',
        news: 'اقتراح خبر علمي',
      },
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      subject: 'الموضوع / عنوان المساهمة',
      message: 'الرسالة أو التفاصيل',
      submit: 'إرسال الآن',
      success: 'تم استلام رسالتك بنجاح! (محاكاة واجهة أمامية — يمكن ربطها لاحقاً بـ EmailJS أو Google Form).',
      error: 'يرجى تعبئة جميع الحقول المطلوبة بشكل صحيح.',
    },
    footer: {
      desc: 'مجتمع أكاديمي ومنصة تعليمية طلابية أسستها الدفعة السابعة بكلية طب الأسنان — جامعة كردفان، السودان.',
      quickLinks: 'روابط سريعة',
      academic: 'الأقسام العلمية',
      connect: 'تواصل معنا',
      rights: '© 2026 Batch 7 Dentistry — جامعة كردفان. جميع الحقوق محفوظة.',
    },
  },
  en: {
    brand: 'Batch 7 Dentistry',
    brandSub: 'Faculty of Dentistry • University of Kordofan',
    slogan: 'One Batch. One Journey. A Future of Smiles.',
    sloganEn: 'دفعة واحدة، رحلة واحدة، ومستقبل مليء بالابتسامات.',
    nav: {
      home: 'Home',
      library: 'Library',
      skills: 'Skills',
      news: 'News',
      quiz: 'Quiz',
      more: 'More',
      about: 'Our Journey',
      community: 'Community',
      research: 'Research',
      tooth: 'Tooth of Week',
      events: 'Events',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    hero: {
      badge: 'Dental Academic Community • University of Kordofan',
      title: 'Elevating Dental Education in One Connected Community',
      desc: 'A student-founded academic platform and educational hub created by Batch 7 Dentistry, University of Kordofan — bringing together modern science, digital resources, practical skills, research, and university memories.',
      ctaPrimary: 'Explore Dentistry',
      ctaSecondary: 'Discover Our Journey',
    },
    stats: {
      hubs: 'Learning Hubs',
      resources: 'Curated Resources',
      questions: 'Interactive Questions',
      memories: 'Academic Milestones',
    },
    common: {
      viewAll: 'View All',
      readMore: 'Read More',
      back: 'Back',
      search: 'Search platform...',
      searchPlaceholder: 'Search news, lectures, skills, events...',
      close: 'Close',
      all: 'All',
      saved: 'Saved',
      save: 'Save',
      sampleNote: 'Sample educational content — ready to be replaced with your batch materials',
      filterBy: 'Filter by',
      resetFilters: 'Reset Filters',
      noResults: 'No results match your current filter.',
    },
    sections: {
      welcomeTitle: 'Welcome to Batch 7 Dentistry',
      welcomeDesc: 'Designed to extend beyond a single batch, this platform serves as a trusted academic hub for dental students seeking deeper understanding and clinical confidence.',
      featuredNews: 'Featured Dental News',
      featuredLib: 'Featured Digital Library',
      skillsTitle: 'Dental Skills & Practical Learning',
      researchTitle: 'Research & Digital Innovation',
      quizTitle: 'Test Your Clinical Knowledge',
      quizDesc: 'Quick interactive quizzes organized by dental subject with instant explanations.',
      toothTitle: 'Tooth of the Week',
      eventsTitle: 'Events & Academic Announcements',
      galleryTitle: 'Batch 7 Memories & Gallery',
      finalCtaTitle: 'Have lecture notes, an article, or an idea to share?',
      finalCtaDesc: 'Help us grow an organized, student-centered dental knowledge hub for everyone.',
      finalCtaBtn: 'Contribute Now',
    },
    about: {
      title: 'About Us — Our Journey',
      subtitle: 'From our very first anatomy lecture to clinical training and the smile of graduation.',
      whoWeAre: 'Who We Are',
      whoWeAreText: 'We are Batch 7 students at the Faculty of Dentistry, University of Kordofan, Sudan. United by curiosity and teamwork, we built this platform to preserve our academic legacy and support fellow dental students.',
      vision: 'Our Vision',
      visionText: 'To become an inspiring bilingual academic reference combining scientific rigor with modern digital learning.',
      mission: 'Our Mission',
      missionText: 'Organize quality study materials, simplify lab and clinical skills, encourage student research, and celebrate our shared journey.',
      valuesTitle: 'Core Values',
      timelineTitle: 'Academic Journey Timeline',
    },
    library: {
      title: 'Digital Dental Library',
      subtitle: 'Lecture notes, summaries, textbooks, past exams, and manuals organized by year and subject.',
      year: 'Academic Year',
      subject: 'Subject',
      type: 'Resource Type',
      savedOnly: 'Saved Only',
      openResource: 'Preview Resource',
      downloadInfo: 'Note: In your production version, connect this button to a direct PDF or Google Drive link.',
    },
    skills: {
      title: 'Dental Skills & Practical Learning',
      subtitle: 'Visual step-by-step guides for tooth carving, morphology, instruments, and lab precision.',
      openGuide: 'Open Full Guide',
      objectives: 'Learning Objectives',
      tools: 'Required Tools & Materials',
      steps: 'Step-by-Step Guide',
      mistakes: 'Common Mistakes to Avoid',
      tips: 'Pro Lab Tips',
    },
    quiz: {
      title: 'Interactive Dental Quiz',
      subtitle: 'Pick a subject, answer multiple-choice questions, and review clinical explanations.',
      subjectLabel: 'Subject Area',
      question: 'Question',
      of: 'of',
      prev: 'Previous',
      next: 'Next',
      submit: 'Submit Answers & See Score',
      scoreTitle: 'Your Final Score',
      review: 'Review Answers & Explanations',
      retry: 'Retry Quiz',
      explanation: 'Clinical Explanation',
      correct: 'Correct',
      incorrect: 'Incorrect',
      unanswered: 'Unanswered',
      answeredCount: 'Answered',
    },
    tooth: {
      title: 'Tooth of the Week',
      subtitle: 'An interactive anatomical showcase of essential teeth frequently tested in exams and clinics.',
      notation: 'Dental Notation (FDI / Universal)',
      roots: 'Number of Roots',
      canals: 'Typical Canal Anatomy',
      surfaces: 'Key Anatomical Features',
      facts: 'Clinical Facts & Pearls',
      quickCheck: 'Quick Concept Check',
    },
    contact: {
      title: 'Contact & Contributions',
      subtitle: 'Submit a scientific article, suggest a library resource, or reach the platform team.',
      tabs: {
        general: 'General Contact',
        article: 'Submit Article',
        resource: 'Submit Resource',
        news: 'Suggest News',
      },
      name: 'Full Name',
      email: 'Email Address',
      subject: 'Subject / Contribution Title',
      message: 'Message or Details',
      submit: 'Send Now',
      success: 'Message received! (Frontend preview — ready to connect to EmailJS or Google Forms later.)',
      error: 'Please fill out all required fields correctly.',
    },
    footer: {
      desc: 'A student-led dental academic community founded by Batch 7 at the Faculty of Dentistry, University of Kordofan, Sudan.',
      quickLinks: 'Quick Links',
      academic: 'Academic Hubs',
      connect: 'Connect',
      rights: '© 2026 Batch 7 Dentistry — University of Kordofan. All rights reserved.',
    },
  },
};

// ============================================================================
// REALISTIC SAMPLE EDUCATIONAL DATA (Bilingual)
// ============================================================================
const NEWS_ARTICLES = [
  {
    id: 'n1',
    category: 'Digital Dentistry',
    categoryAr: 'طب الأسنان الرقمي',
    date: '2026-12-18',
    source: 'Editorial Sample • Batch 7 Hub',
    image: IMAGES.digital,
    titleEn: 'How Intraoral Scanners Are Transforming Pre-Clinical Prosthodontics',
    titleAr: 'كيف تُحدث الماسحات الضوئية الفموية تحولاً في تعليم التركيبات؟',
    descEn: 'An accessible look at digital impressions, chairside accuracy, and how students benefit from 3D visualization during crown preparations.',
    descAr: 'نظرة مبسطة حول الطبعات الرقمية ودقة النماذج ثلاثية الأبعاد وكيف تساعد الطلاب في تقييم تحضير التيجان بدقة أعلى.',
    bodyEn: [
      'Digital impressions have moved from specialized clinics into everyday dental education. Intraoral scanners capture high-resolution 3D surface geometry of prepared teeth without traditional elastomeric trays.',
      'For students learning fixed prosthodontics, instant digital feedback helps highlight undercuts, finish-line continuity, and occlusal clearance before a lab technician ever pours a cast.',
      'As digital workflows expand across dental schools, combining solid manual fundamentals with digital literacy prepares graduates for modern clinical practice.',
    ],
    bodyAr: [
      'انتقلت الطبعات الرقمية من العيادات التخصصية المتقدمة إلى صميم التعليم الجامعي. تلتقط الماسحات الفموية هندسة سطح السن بدقة عالية ثلاثية الأبعاد دون الحاجة لقوالب الطبعات التقليدية.',
      'بالنسبة لطلاب التركيبات الثابتة، توفر المراجعة الرقمية الفورية فرصة ممتازة لاكتشاف مناطق الإعاقة (Undercuts)، ووضوح خط الإنهاء، والمسافة الإطباقية المطلوبة للتعويض.',
      'ومع اتساع نطاق التحول الرقمي عالمياً، يصبح الجمع بين المهارة اليدوية الأساسية والفهم الرقمي ميزة حقيقية لأطباء أسنان المستقبل.',
    ],
  },
  {
    id: 'n2',
    category: 'AI in Dentistry',
    categoryAr: 'الذكاء الاصطناعي في طب الأسنان',
    date: '2026-12-10',
    source: 'Editorial Sample • Batch 7 Hub',
    image: IMAGES.hero,
    titleEn: 'AI-Assisted Radiographic Screening: What Dental Students Should Know',
    titleAr: 'الذكاء الاصطناعي في قراءة الأشعة السنية: ما الذي يجب أن يعرفه الطالب؟',
    descEn: 'Understanding how machine learning models flag early interproximal caries and periapical radiolucencies while keeping clinical judgment central.',
    descAr: 'فهم دور نماذج التعلم الآلي في رصد التسوس المبكر وآفات الذروة في صور الأشعة، مع بقاء الحكم السريري للطبيب هو الأساس.',
    bodyEn: [
      'Modern dental imaging tools increasingly integrate pattern-recognition algorithms designed to highlight subtle enamel demineralization, bone loss, and endodontic lesions.',
      'Rather than replacing clinical diagnosis, these systems function as a structured second opinion—encouraging students to double-check anatomical landmarks and verify findings clinically.',
      'Critical evaluation of sensitivity, specificity, and dataset bias remains an essential research skill for young dentists entering an AI-augmented clinic.',
    ],
    bodyAr: [
      'تدمج أدوات التصوير السني الحديثة بشكل متزايد خوارزميات التعرف على الأنماط للمساعدة في إبراز التغيرات المبكرة في المينا وفقدان العظم والآفات الذروية.',
      'لا تهدف هذه الأنظمة إلى استبدال الطبيب، بل تعمل كرأي ثانٍ منظم يساعد الطالب على تدقيق المعالم التشريحية ومقارنتها بالفحص السريري.',
      'ويبقى فهم الدقة العلمية والانحيازات المحتملة في البيانات مهارة بحثية أساسية لكل طالب طب أسنان معاصر.',
    ],
  },
  {
    id: 'n3',
    category: 'Clinical Education',
    categoryAr: 'التعليم السريري',
    date: '2026-11-29',
    source: 'Editorial Sample • Batch 7 Hub',
    image: IMAGES.carving,
    titleEn: 'Mastering Tooth Morphology: Why Wax Carving Still Builds Better Clinicians',
    titleAr: 'إتقان تشريح الأسنان: لماذا يبني النحت بالشمع أطباء أكثر مهارة؟',
    descEn: 'Developing psychomotor control, groove symmetry, and proximal contact awareness through hands-on dental carving labs.',
    descAr: 'تطوير التآزر البصري الحركي، وفهم خطوط النمو ونقاط التماس من خلال تدريبات معمل النحت اليدوي.',
    bodyEn: [
      'Even in the era of CAD/CAM restorations, manual wax carving trains the eye and hand to respect marginal ridges, embrasures, and physiologic contours.',
      'Students who practice structured carving consistently perform more predictable composite sculpting and crown adjustments during their clinical years.',
      'Focus on proportion first: establish clean buccal-lingual and mesial-distal outlines before refining developmental grooves and triangular ridges.',
    ],
    bodyAr: [
      'حتى في عصر التصميم والتصنيع الرقمي (CAD/CAM)، يدرّب النحت اليدوي بالشمع العين واليد على احترام الحواف الحدية والفراغات البينية والانحناءات الفسيولوجية الطبيعية.',
      'تشير الخبرات التعليمية إلى أن الطلاب الذين يتقنون النحت المخبري يكون أداؤهم أكثر دقة وثقة عند بناء الحشوات التجميلية وتعديل الإطباق في العيادة.',
      'القاعدة الذهبية في المعمل هي البدء بالنسب الخارجية والأبعاد الأساسية قبل الانشغال بتفاصيل الميازيب والحدبات الدقيقة.',
    ],
  },
];

const LIBRARY_RESOURCES = [
  {
    id: 'r1',
    year: 'Year 2',
    subject: 'Dental Anatomy',
    subjectAr: 'تشريح الأسنان',
    type: 'Lecture Notes',
    typeAr: 'مذكرات محاضرات',
    format: 'PDF',
    titleEn: 'Complete Permanent Dentition Morphology Summary',
    titleAr: 'ملخص شامل لتشريح الأسنان الدائمة ومقارناتها',
    descEn: 'Structured side-by-side comparison tables covering eruption dates, root counts, cusp patterns, and clinical landmarks.',
    descAr: 'جداول مقارنة منظمة تغطي أوقات البزوغ، أعداد الجذور، الحدبات، وأهم المعالم التشريحية للامتحان.',
    pages: '28 pages',
    updated: 'Dec 2026',
  },
  {
    id: 'r2',
    year: 'Year 3',
    subject: 'Endodontics',
    subjectAr: 'علاج الجذور',
    type: 'Study Guide',
    typeAr: 'دليل دراسي',
    format: 'PDF',
    titleEn: 'Access Cavity Design & Root Canal Anatomy Guide',
    titleAr: 'دليل تصميم فتحة الدخول وتشريح القنوات الجذرية',
    descEn: 'Practical reference covering typical vs. variable canal configurations including MB2 detection tips.',
    descAr: 'مرجع عملي يغطي الأشكال الشائعة والمتغيرة للقنوات الجذرية مع نصائح للعثور على قناة MB2.',
    pages: '19 pages',
    updated: 'Dec 2026',
  },
  {
    id: 'r3',
    year: 'Year 4',
    subject: 'Operative',
    subjectAr: 'المعالجة التحفظية',
    type: 'Practical Manual',
    typeAr: 'دليل عملي',
    format: 'PDF',
    titleEn: 'Class I & II Composite Restoration Step Checklist',
    titleAr: 'قائمة خطوات حشوات الكومبوزيت (الصنف الأول والثاني)',
    descEn: 'Chairside clinical sequence from rubber dam isolation and matrix placement to finishing and polishing.',
    descAr: 'تسلسل سريري منظم بدءاً من العزل بالحاجز المطاطي والمصفوفة وحتى التلميع وفحص الإطباق.',
    pages: '14 pages',
    updated: 'Nov 2026',
  },
  {
    id: 'r4',
    year: 'Year 3',
    subject: 'Oral Pathology',
    subjectAr: 'أمراض الفم',
    type: 'Past Exams',
    typeAr: 'امتحانات سابقة',
    format: 'PDF',
    titleEn: 'Odontogenic Cysts & Tumors High-Yield Questions',
    titleAr: 'أسئلة امتحانات مجمّعة: الأكياس والأورام السنية',
    descEn: 'Reviewed collection of previous exam questions with answer keys and radiographic comparison clues.',
    descAr: 'مجموعة منتقاة من أسئلة السنوات السابقة مع مفاتيح الحل وفروقات صور الأشعة.',
    pages: '22 pages',
    updated: 'Nov 2026',
  },
  {
    id: 'r5',
    year: 'Year 1',
    subject: 'Basic Sciences',
    subjectAr: 'العلوم الأساسية',
    type: 'Reference',
    typeAr: 'مرجع أكاديمي',
    format: 'PDF',
    titleEn: 'Head & Neck Osteology Quick Visual Atlas',
    titleAr: 'أطلس مبسط لعظام الرأس والعنق وفتحاتها',
    descEn: 'Clean visual overview of cranial foramina, masticatory muscles, and trigeminal nerve pathways.',
    descAr: 'مراجعة بصرية واضحة لثقوب الجمجمة وعضلات المضغ ومسارات العصب الخامس.',
    pages: '36 pages',
    updated: 'Oct 2026',
  },
  {
    id: 'r6',
    year: 'Year 4',
    subject: 'Prosthodontics',
    subjectAr: 'التركيبات السنية',
    type: 'Study Guide',
    typeAr: 'دليل دراسي',
    format: 'PDF',
    titleEn: 'Crown Preparation Principles & Finish Lines',
    titleAr: 'مبادئ تحضير التيجان وأنواع خطوط الإنهاء',
    descEn: 'Retention, resistance form, biological width, and choosing chamfer vs. shoulder margins.',
    descAr: 'مفاهيم الثبات والمقاومة والعرض الحيوي ومتى نختار خط الإنهاء Chamfer مقابل Shoulder.',
    pages: '16 pages',
    updated: 'Dec 2026',
  },
];

const SKILLS_GUIDES = [
  {
    id: 's1',
    level: 'Pre-Clinical',
    levelAr: 'ما قبل السريري',
    duration: '45 min',
    image: IMAGES.carving,
    titleEn: 'Wax Carving: Mandibular First Molar (#36)',
    titleAr: 'نحت الشمع: الرحى الأولى السفلية (#36)',
    summaryEn: 'Build balanced 5-cusp morphology, clean buccal grooves, and accurate lingual convergence.',
    summaryAr: 'تعلم بناء التوازن بين الحدبات الخمس والميازيب الشدقية والميل اللساني الصحيح.',
    objectivesEn: [
      'Identify the three buccal cusps (MB, DB, D) and two lingual cusps (ML, DL).',
      'Establish the wider mesiodistal dimension relative to buccolingual width.',
      'Carve functional triangular ridges meeting at a central pit.',
    ],
    objectivesAr: [
      'التمييز الدقيق بين الحدبات الشدقية الثلاث والحدبتين اللسانيتين.',
      'ضبط زيادة البعد الأنسي-الوحشي مقارنة بالبعد الشدقي-اللساني.',
      'نحت الحواف المثلثة بشكل متناغم يلتقي في الحفرة المركزية.',
    ],
    toolsEn: ['Wax block', 'Lecron carver', 'Hollenback carver', 'Boley gauge / millimeter ruler', 'Alcohol lamp & cotton'],
    toolsAr: ['قالب شمع للنحت', 'منحتة ليكرون (Lecron)', 'منحتة هولنباك (Hollenback)', 'مسطرة مليمترية / Boley gauge', 'موقد كحول وقطن للتنعيم'],
    stepsEn: [
      'Mark the midline and divide the crown block proportionally from occlusal and buccal views.',
      'Draw the pentagonal occlusal outline tapering slightly toward the distal and lingual aspects.',
      'Create the primary groove lines separating buccal from lingual cusps before rounding slopes.',
      'Carve the distobuccal and mesiobuccal grooves smoothly without creating deep sharp cuts.',
      'Polish contours gently using dampened cotton or light flame control.',
    ],
    stepsAr: [
      'حدّد خط المنتصف وقسّم قالب الشمع وفق النسب القياسية من المنظرين الإطباقي والشدقي.',
      'ارسم المخطط الخماسي الإطباقي مع تضيّق خفيف باتجاه الوحشي واللساني.',
      'افتح خطوط الميازيب الرئيسية للفصل بين الحدبات الشدقية واللسانية قبل تدوير المنحدرات.',
      'انحت الميزابين الشدقي الأنسي والوحشي بسلاسة وتجنب الحفر العميق الحاد.',
      'نعّم السطوح النهائية بلطف باستخدام قطعة قطن مبللة أو حرارة خفيفة محسوبة.',
    ],
    mistakesEn: [
      'Making all five cusps equal in size (distal cusp should be noticeably smallest).',
      'Carving sharp vertical walls instead of natural convex buccal/lingual contours.',
      'Ignoring the lingual inclination of the occlusal table.',
    ],
    mistakesAr: [
      'جعل الحدبات الخمس متساوية الحجم (يجب أن تكون الحدبة الوحشية هي الأصغر بوضوح).',
      'ترك الجدران عمودية حادة بدلاً من التحدبات الطبيعية للسطوح.',
      'نسيان الميل اللساني الطبيعي للسطح الإطباقي.',
    ],
    tipsEn: [
      'Always hold the carver with a modified pen grasp and rest your ring finger for control.',
      'Inspect symmetry every 5 minutes against natural dentition diagrams.',
    ],
    tipsAr: [
      'امسك المنحتة دائماً بمسكة القلم المعدلة مع تثبيت إصبع البنصر للتحكم الكامل.',
      'راجع التماثل كل 5 دقائق مقارنة بمخططات التشريح الطبيعي.',
    ],
  },
  {
    id: 's2',
    level: 'Clinical Prep',
    levelAr: 'تجهيز سريري',
    duration: '25 min',
    image: IMAGES.digital,
    titleEn: 'Essential Dental Examination Tray & Instrument Ergonomics',
    titleAr: 'ترتيب صينية الفحص السني ومسك الأدوات الأساسية',
    summaryEn: 'Master the core four instruments (Mirror, Explorer, Probe, Tweezer) and fulcrum stability.',
    summaryAr: 'إتقان استخدام الأدوات الأربع الأساسية (المرآة، المسبار، المجس اللثوي، والملقط) مع نقاط الارتكاز.',
    objectivesEn: [
      'Demonstrate proper indirect vision and retraction using the mouth mirror.',
      'Differentiate explorer tactile feedback from aggressive probing pressure.',
      'Use light walking strokes with the periodontal probe.',
    ],
    objectivesAr: [
      'تطبيق الرؤية غير المباشرة وإبعاد الخد واللسان بالمرآة باحترافية.',
      'التمييز بين اللمس التحسسي بالمسبار وبين الضغط الزائد الضار بالمينا.',
      'استخدام حركة المشي الخفيفة عند قياس الجيوب بالمجس اللثوي.',
    ],
    toolsEn: ['Mouth mirror (#5)', 'Shepherd hook explorer', 'Periodontal probe (UNC-15)', 'Cotton pliers / tweezers', 'Sterile gauze'],
    toolsAr: ['مرآة فموية رقم 5', 'مسبار استكشافي (Explorer)', 'مجس لثوي (UNC-15)', 'ملقط قطني (Tweezers)', 'شاش معقم'],
    stepsEn: [
      'Arrange instruments in strict order of use from left to right on a sterile tray.',
      'Maintain a stable intraoral finger rest on sound tooth structure adjacent to the working site.',
      'Use the mirror simultaneously for illumination, retraction, and indirect viewing.',
      'Record six probing points per tooth consistently (MB, B, DB, ML, L, DL).',
    ],
    stepsAr: [
      'رتّب الأدوات على الصينية المعقمة وفق تسلسل استخدامها الفعلي.',
      'حافظ على نقطة ارتكاز داخل فموية ثابتة على سن سليم مجاور لموقع العمل.',
      'استخدم المرآة بفعالية للإضاءة والإبعاد والرؤية غير المباشرة في آنٍ واحد.',
      'سجّل القياسات اللثوية في 6 نقاط لكل سن بطريقة منتظمة دائماً.',
    ],
    mistakesEn: [
      'Over-pressing the explorer into early demineralized white-spot lesions.',
      'Floating hands without a finger rest, reducing accuracy and patient comfort.',
    ],
    mistakesAr: [
      'الضغط القوي بالمسبار داخل آفات البقع البيضاء المبكرة مما يسبب تكسرها.',
      'العمل دون نقطة ارتكاز للأصابع مما يقلل الدقة وراحة المريض.',
    ],
    tipsEn: [
      'Sit in the 9–12 o’clock ergonomic zone (for right-handed operators) keeping shoulders relaxed.',
    ],
    tipsAr: [
      'حافظ على وضعية الجلوس المريحة (الساعة 9 إلى 12 لمستخدمي اليد اليمنى) مع استرخاء الكتفين.',
    ],
  },
];

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    subject: 'Dental Anatomy',
    questionEn: 'Which permanent tooth most commonly exhibits the Cusp of Carabelli on the mesiopalatal cusp?',
    questionAr: 'أي سن دائم يُظهر عادةً حدبة كارابيلي (Cusp of Carabelli) على الحدبة الأنسية الحنكية؟',
    optionsEn: ['Maxillary First Molar (#16 / #26)', 'Mandibular First Molar (#36 / #46)', 'Maxillary Second Premolar (#15 / #25)', 'Mandibular First Premolar (#34 / #44)'],
    optionsAr: ['الرحى الأولى العلوية (#16 / #26)', 'الرحى الأولى السفلية (#36 / #46)', 'الضاحك الثاني العلوي (#15 / #25)', 'الضاحك الأول السفلي (#34 / #44)'],
    answer: 0,
    expEn: 'The Cusp of Carabelli is a classic non-functional fifth cusp located on the palatal surface of the mesiopalatal cusp of the maxillary first molar.',
    expAr: 'تُعد حدبة كارابيلي معلماً تشريحياً مميزاً على السطح الحنكي للحدبة الأنسية الحنكية للرحى الأولى العلوية الدائمة.',
  },
  {
    id: 'q2',
    subject: 'Endodontics',
    questionEn: 'Where is the extra canal (MB2) most frequently found during endodontic access?',
    questionAr: 'أين توجد القناة الإضافية (MB2) بشكل شائع عند إجراء علاج الجذور؟',
    optionsEn: ['Palatal root of maxillary first molar', 'Mesiobuccal root of maxillary first molar', 'Distal root of mandibular second molar', 'Mandibular canine'],
    optionsAr: ['الجذر الحنكي للرحى الأولى العلوية', 'الجذر الأنسي الشدقي للرحى الأولى العلوية', 'الجذر الوحشي للرحى الثانية السفلية', 'الناب السفلي'],
    answer: 1,
    expEn: 'The mesiobuccal root of the maxillary first molar contains a second mesiobuccal canal (MB2) in the majority of teeth, usually positioned palatal to MB1.',
    expAr: 'يحتوي الجذر الأنسي الشدقي للرحى الأولى العلوية على قناة ثانية (MB2) في معظم الحالات، وتقع عادةً إلى الجهة الحنكية من القناة MB1.',
  },
  {
    id: 'q3',
    subject: 'Dental Anatomy',
    questionEn: 'Which mandibular tooth normally has five cusps arranged in a Y-groove pattern?',
    questionAr: 'أي سن سفلي يمتلك عادةً خمس حدبات مرتبة بنمط ميازيب يشبه حرف Y؟',
    optionsEn: ['Mandibular Second Molar', 'Mandibular First Molar', 'Mandibular Second Premolar', 'Mandibular First Premolar'],
    optionsAr: ['الرحى الثانية السفلية', 'الرحى الأولى السفلية', 'الضاحك الثاني السفلي', 'الضاحك الأول السفلي'],
    answer: 1,
    expEn: 'The mandibular first molar (#36/#46) is the largest mandibular tooth and classically features 5 cusps (MB, DB, D, ML, DL).',
    expAr: 'الرحى الأولى السفلية (#36/#46) هي أكبر أسنان الفك السفلي وتمتلك عادةً خمس حدبات واضحة.',
  },
  {
    id: 'q4',
    subject: 'Operative',
    questionEn: 'What is the primary goal of using a rubber dam during composite resin restorations?',
    questionAr: 'ما الهدف الرئيسي من استخدام الحاجز المطاطي (Rubber Dam) أثناء حشوات الكومبوزيت؟',
    optionsEn: ['Speeding up enamel etching time', 'Moisture control, isolation, and patient protection', 'Eliminating the need for bonding agents', 'Widening the cavity preparation'],
    optionsAr: ['تسريع وقت التخريش الحمضي فقط', 'العزل التام من الرطوبة وحماية المريض', 'الاستغناء عن المادة الرابطة (Bond)', 'توسيع تحضير الحفرة السنية'],
    answer: 1,
    expEn: 'Rubber dam isolation prevents saliva and blood contamination, significantly improves resin bond durability, enhances visibility, and protects the airway.',
    expAr: 'يمنع الحاجز المطاطي تلوث السن باللعاب والدم، مما يرفع نجاح الالتصاق، ويحسن الرؤية، ويحمي المجرى التنفسي للمريض.',
  },
  {
    id: 'q5',
    subject: 'Prosthodontics',
    questionEn: 'Which finish line is typically recommended for monolithic zirconia or all-ceramic crowns?',
    questionAr: 'أي خط إنهاء يُوصى به عادةً للتيجان الخزفية الكاملة أو الزيركون؟',
    optionsEn: ['Knife-edge margin', 'Deep chamfer or rounded shoulder', 'Beveled feather-edge', 'No finish line required'],
    optionsAr: ['حافة سكين (Knife-edge)', 'Chamfer عميق أو Shoulder مدوّر', 'حافة ريشية مشطوفة', 'لا يلزم خط إنهاء'],
    answer: 1,
    expEn: 'Rounded shoulder or deep chamfer finish lines provide adequate bulk and smooth internal angles to minimize stress concentration in ceramic restorations.',
    expAr: 'يوفر خط الإنهاء Rounded Shoulder أو Deep Chamfer سماكة كافية للخزف ويقلل تركّز الإجهادات الداخلية عند الحواف.',
  },
];

const TOOTH_OF_WEEK_LIST = [
  {
    id: 't16',
    nameEn: 'Maxillary First Molar',
    nameAr: 'الرحى الأولى العلوية',
    fdi: '#16 / #26',
    universal: '#3 / #14',
    rootsEn: '3 Roots (Palatal, Mesiobuccal, Distobuccal)',
    rootsAr: '3 جذور (حنكي، أنسي شدقي، وحشي شدقي)',
    canalsEn: '3 to 4 canals (MB2 present in >60–70% of cases)',
    canalsAr: '3 إلى 4 قنوات (قناة MB2 شائعة جداً)',
    featuresEn: [
      'Rhomboidal occlusal outline with acute MB and DP angles',
      'Oblique ridge connecting mesiopalatal and distobuccal cusps',
      'Cusp of Carabelli on the mesiopalatal cusp',
      'Palatal root is the longest and broadest',
    ],
    featuresAr: [
      'مخطط إطباقي معيّني الشكل بزاويتين حادتين (MB و DP)',
      'الحافة المائلة (Oblique Ridge) تصل بين الحدبة الأنسية الحنكية والوحشية الشدقية',
      'وجود حدبة كارابيلي على الحدبة الأنسية الحنكية',
      'الجذر الحنكي هو الأطول والأوسع تشريحياً',
    ],
    factsEn: 'Erupts around age 6 as the cornerstone of Angle’s classification of occlusion—never preceded by a primary tooth.',
    factsAr: 'تبزغ حوالي عمر 6 سنوات وتُعد حجر الزاوية في تصنيف أنجل للإطباق، ولا يسبقها سن لبني.',
    checkQEn: 'Which ridge connects the mesiopalatal and distobuccal cusps?',
    checkQAr: 'أي حافة تصل بين الحدبة الأنسية الحنكية والوحشية الشدقية؟',
    checkAnsEn: 'The Oblique Ridge.',
    checkAnsAr: 'الحافة المائلة (Oblique Ridge).',
  },
  {
    id: 't36',
    nameEn: 'Mandibular First Molar',
    nameAr: 'الرحى الأولى السفلية',
    fdi: '#36 / #46',
    universal: '#19 / #30',
    rootsEn: '2 Roots (Mesial & Distal)',
    rootsAr: 'جذران (أنسي ووحشي)',
    canalsEn: '3 canals typically (MB, ML, D — sometimes 4)',
    canalsAr: '3 قنوات غالباً (MB، ML، D وأحياناً 4)',
    featuresEn: [
      'Pentagonal occlusal outline with 5 cusps',
      'Two buccal grooves (Mesiobuccal and Distobuccal)',
      'Distal cusp is the smallest of all five cusps',
      'Mesial root exhibits broad concavity and curved canals',
    ],
    featuresAr: [
      'مخطط إطباقي خماسي يحتوي على 5 حدبات',
      'ميزابان شدقيان (أنسي شدقي ووحشي شدقي)',
      'الحدبة الوحشية هي الأصغر حجماً بين الحدبات الخمس',
      'الجذر الأنسي عريض ويمتلك انحناءً شائعاً في القنوات',
    ],
    factsEn: 'The first permanent tooth to erupt in the mandibular arch and the most frequently restored tooth in adulthood.',
    factsAr: 'أول سن دائم يبزغ في الفك السفلي وأكثر الأسنان عرضةً للحاجة إلى الترميم لاحقاً.',
    checkQEn: 'How many buccal grooves are visible on #36?',
    checkQAr: 'كم عدد الميازيب الشدقية الظاهرة على الرحى الأولى السفلية؟',
    checkAnsEn: 'Two buccal grooves.',
    checkAnsAr: 'ميزابان شدقيان (Mesiobuccal & Distobuccal).',
  },
  {
    id: 't11',
    nameEn: 'Maxillary Central Incisor',
    nameAr: 'القاطعة المركزية العلوية',
    fdi: '#11 / #21',
    universal: '#8 / #9',
    rootsEn: '1 Conical Root',
    rootsAr: 'جذر واحد مخروطي',
    canalsEn: '1 Central Canal',
    canalsAr: 'قناة جذرية واحدة مركزية',
    featuresEn: [
      'Widest anterior tooth mesiodistally',
      'Sharp mesioincisal angle vs. rounded distoincisal angle',
      'Pronounced palatal fossa bordered by marginal ridges & cingulum',
      'Three mamelons visible on newly erupted incisal edges',
    ],
    featuresAr: [
      'أعرض سن أمامي في البعد الأنسي-الوحشي',
      'زاوية أنسية قاطعة حادة مقارنة بزاوية وحشية مستديرة',
      'حفرة حنكية واضحة محاطة بحافتين حديتين وحدبة لسانية (Cingulum)',
      'ثلاث نتوءات (Mamelons) ظاهرة عند البزوغ المبكر',
    ],
    factsEn: 'Plays the primary aesthetic role in smile symmetry, lip support, and phonetic articulation (F, V, Th sounds).',
    factsAr: 'تلعب الدور الجمالي الأبرز في تناسق الابتسامة ودعم الشفة ومخارج الحروف الأساسية.',
    checkQEn: 'Which incisal angle is sharper on #11?',
    checkQAr: 'أي زاوية قاطعة أكثر حدة في القاطعة المركزية العلوية؟',
    checkAnsEn: 'The mesioincisal angle.',
    checkAnsAr: 'الزاوية الأنسية القاطعة (Mesioincisal).',
  },
];

const EVENTS_LIST = [
  {
    id: 'e1',
    category: 'Workshop',
    categoryAr: 'ورشة عمل',
    date: '2027-01-18',
    locationEn: 'Faculty Dental Lab • University of Kordofan',
    locationAr: 'معمل كلية طب الأسنان • جامعة كردفان',
    titleEn: 'Tooth Carving Practical Refinement Workshop',
    titleAr: 'ورشة تدريبية عملية: إتقان نحت الأسنان بالشمع',
    descEn: 'Hands-on peer mentoring session helping junior dental students perfect molar grooves and proportions.',
    descAr: 'جلسة إرشاد عملي بين الطلاب لمساعدة المراحل الأولى على ضبط نسب وميازيب الأرحاء.',
  },
  {
    id: 'e2',
    category: 'Seminar',
    categoryAr: 'ندوة علمية',
    date: '2027-01-29',
    locationEn: 'Online Live Session (Batch 7 Hub)',
    locationAr: 'جلسة مباشرة عبر الإنترنت • منصة الدفعة 7',
    titleEn: 'Intro to Digital Dentistry & Student Research',
    titleAr: 'مدخل إلى طب الأسنان الرقمي ومهارات البحث الطلابي',
    descEn: 'Exploring literature searches, poster presentations, and practical research topics for undergraduates.',
    descAr: 'استعراض طرق البحث في قواعد البيانات وإعداد الملصقات العلمية واختيار أفكار الأبحاث الطلابية.',
  },
  {
    id: 'e3',
    category: 'Community',
    categoryAr: 'نشاط طلابي',
    date: '2027-02-12',
    locationEn: 'El Obeid Community Outreach',
    locationAr: 'مبادرة مجتمعية • مدينة الأبيض',
    titleEn: 'Oral Health Awareness Day (Sample Event)',
    titleAr: 'يوم التوعية بصحة الفم والأسنان (فعالية نموذجية)',
    descEn: 'Community education focusing on preventive brushing, fluoride awareness, and pediatric oral hygiene.',
    descAr: 'حملة توعية مجتمعية تركز على طرق التفريش الصحيحة والوقاية وأهمية العناية المبكرة بأسنان الأطفال.',
  },
];

const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'Labs',
    categoryAr: 'المعامل',
    image: IMAGES.carving,
    titleEn: 'Morphology & Wax Carving Bench',
    titleAr: 'منضدة معمل التشريح والنحت بالشمع',
    descEn: 'Precision tools and anatomical molar models from pre-clinical training.',
    descAr: 'أدوات النحت الدقيقة ونماذج الأرحاء خلال تدريبات ما قبل المرحلة السريرية.',
  },
  {
    id: 'g2',
    category: 'Innovation',
    categoryAr: 'الابتكار',
    image: IMAGES.digital,
    titleEn: 'Digital Scanning Concept Station',
    titleAr: 'محطة التصور الرقمي والمسح ثلاثي الأبعاد',
    descEn: 'Visualizing arch geometry and occlusion through modern dental technology.',
    descAr: 'استكشاف هندسة القوس السنية والإطباق عبر التقنيات الرقمية الحديثة.',
  },
  {
    id: 'g3',
    category: 'Academic',
    categoryAr: 'أكاديمي',
    image: IMAGES.hero,
    titleEn: 'Batch 7 Identity & Scientific Emblem',
    titleAr: 'الهوية البصرية العلمية للدفعة السابعة',
    descEn: 'Representing the balance between scientific clarity and compassionate dental care.',
    descAr: 'رمز يجمع بين الدقة العلمية والاهتمام الإنساني بابتسامة المريض.',
  },
];

const TIMELINE_ITEMS = [
  {
    year: 'Year 1',
    titleEn: 'Foundations & Curiosity',
    titleAr: 'البداية والعلوم الأساسية',
    descEn: 'First steps into anatomy, histology, and discovering our collective identity as Batch 7.',
    descAr: 'أول خطوة في التشريح وعلم الأنسجة وتشكيل الهوية المشتركة لدفعتنا السابعة.',
  },
  {
    year: 'Year 2',
    titleEn: 'Morphology & Wax Labs',
    titleAr: 'التشريح السني ومعامل النحت',
    descEn: 'Hours of wax carving, drawing cusps, and turning textbook theory into hand skill.',
    descAr: 'ساعات طويلة من النحت بالشمع وتحويل المعلومات النظرية إلى مهارة يدوية دقيقة.',
  },
  {
    year: 'Year 3',
    titleEn: 'Pathology & Pre-Clinical Mastery',
    titleAr: 'الأمراض والمهارات ما قبل السريرية',
    descEn: 'Diving deep into oral pathology, pharmacology, endodontics, and restorative foundations.',
    descAr: 'التعمق في أمراض الفم والأدوية وعلاج الجذور وتأسيس مهارات الحشوات.',
  },
  {
    year: 'Year 4',
    titleEn: 'Entering the Clinics',
    titleAr: 'الانتقال إلى العيادات السريرية',
    descEn: 'First real patient smiles, clinical responsibility, and peer-to-peer knowledge sharing.',
    descAr: 'أولى خطوات التعامل الحقيقي مع المرضى وتحمل المسؤولية السريرية ومشاركة الخبرة.',
  },
  {
    year: 'Year 5',
    titleEn: 'Comprehensive Care & Legacy',
    titleAr: 'الرعاية الشاملة وصناعة الأثر',
    descEn: 'Graduation horizon, research projects, and leaving Batch 7 Dentistry as a lasting gift.',
    descAr: 'أفق التخرج، الأبحاث العلمية، وترك هذه المنصة كأثر مستمر للدفعات القادمة.',
  },
];

const COMMUNITY_PROFILES = [
  {
    id: 'p1',
    initials: 'B7',
    roleEn: 'Academic Committee Lead (Sample)',
    roleAr: 'منسق اللجنة الأكاديمية (نموذج)',
    level: 'Year 4',
    interestsEn: 'Endodontics • Clinical Guides',
    interestsAr: 'علاج الجذور • الأدلة السريرية',
    bioEn: 'Coordinates lecture summaries and organizes peer revision sessions before block exams.',
    bioAr: 'ينظم تلخيص المحاضرات وجلسات المراجعة الجماعية قبل الاختبارات.',
  },
  {
    id: 'p2',
    initials: 'RS',
    roleEn: 'Research & Innovation Lead (Sample)',
    roleAr: 'مسؤول البحث العلمي والابتكار (نموذج)',
    level: 'Year 4',
    interestsEn: 'AI in Dentistry • Oral Pathology',
    interestsAr: 'الذكاء الاصطناعي • أمراض الفم',
    bioEn: 'Curates scientific articles and mentors student literature review initiatives.',
    bioAr: 'يشرف على انتقاء المقالات العلمية وتشجيع المبادرات البحثية الطلابية.',
  },
  {
    id: 'p3',
    initials: 'LB',
    roleEn: 'Practical Labs Mentor (Sample)',
    roleAr: 'مدرب المهارات المخبرية (نموذج)',
    level: 'Year 3',
    interestsEn: 'Tooth Carving • Prosthodontics',
    interestsAr: 'نحت الأسنان • التركيبات',
    bioEn: 'Creates step-by-step carving checklists and guides junior students during lab hours.',
    bioAr: 'يعد أدلة عملية لنحت الأسنان ويساعد طلاب المراحل الأولى داخل المعمل.',
  },
  {
    id: 'p4',
    initials: 'CM',
    roleEn: 'Community & Media Team (Sample)',
    roleAr: 'فريق المجتمع والإعلام (نموذج)',
    level: 'Year 2',
    interestsEn: 'Public Health • Photography',
    interestsAr: 'صحة الفم العامة • التوثيق',
    bioEn: 'Documents university milestones, workshops, and outreach awareness campaigns.',
    bioAr: 'يوثق محطات الدفعة والورش وحملات التوعية المجتمعية.',
  },
];

// ============================================================================
// CUSTOM SVG BRAND LOGO
// ============================================================================
function Batch7Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${
          light
            ? 'bg-white/15 border border-white/25'
            : 'bg-gradient-to-br from-[#0B2B45] to-[#16A6A1]'
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
          <path
            d="M11 8.5C13.5 7 16 8.2 18 9.2C20 8.2 22.5 7 25 8.5C28.2 10.5 28.5 16 26.2 20.5C24.7 23.5 24 27.5 22.2 28.5C20.5 29.4 19.8 26.5 19 23.5C18.6 22 17.4 22 17 23.5C16.2 26.5 15.5 29.4 13.8 28.5C12 27.5 11.3 23.5 9.8 20.5C7.5 16 7.8 10.5 11 8.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="15.5" r="2.2" fill="#5EEAD4" />
        </svg>
      </div>
      <div className="leading-tight">
        <div
          className={`font-extrabold text-sm sm:text-base tracking-tight ${
            light ? 'text-white' : 'text-[#0B2B45]'
          }`}
        >
          Batch 7 <span className="text-[#16A6A1]">Dentistry</span>
        </div>
        <div
          className={`text-[10px] font-medium hidden sm:block ${
            light ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          University of Kordofan
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('ar');
  const [page, setPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Article reading state
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [newsFilter, setNewsFilter] = useState('All');

  // Library state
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

  // Skills modal state
  const [activeSkill, setActiveSkill] = useState(null);

  // Quiz state
  const [quizSubject, setQuizSubject] = useState('All');
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizReviewMode, setQuizReviewMode] = useState(false);

  // Tooth of the Week state
  const [selectedToothId, setSelectedToothId] = useState('t16');
  const [showToothAnswer, setShowToothAnswer] = useState(false);

  // Events state
  const [eventFilter, setEventFilter] = useState('All');
  const [savedEvents, setSavedEvents] = useState([]);
  const [activeEvent, setActiveEvent] = useState(null);

  // Gallery state
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Contact form state
  const [contactTab, setContactTab] = useState('general');
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });

  const isAr = lang === 'ar';
  const t = T[lang];

  useEffect(() => {
    try {
      document.documentElement.dir = isAr ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    } catch {
      // safe ignore in isolated previews
    }
  }, [isAr, lang]);

  useEffect(() => {
    try {
      localStorage.setItem('b7_saved_resources', JSON.stringify(savedIds));
    } catch {
      // ignore storage restrictions
    }
  }, [savedIds]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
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
          ? isAr
            ? 'تمت إزالة المورد من المحفوظات'
            : 'Removed from saved resources'
          : isAr
          ? 'تم حفظ المورد في قائمة المراجعة'
          : 'Saved to your study list'
      );
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const toggleSaveEvent = (id) => {
    setSavedEvents((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists
          ? isAr
            ? 'تم إلغاء حفظ الفعالية'
            : 'Event reminder removed'
          : isAr
          ? 'تمت إضافة الفعالية إلى اهتماماتك'
          : 'Event added to your reminders'
      );
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  // Filtered Quiz Questions
  const filteredQuiz = useMemo(() => {
    if (quizSubject === 'All') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.subject === quizSubject);
  }, [quizSubject]);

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

  // Filtered Library Resources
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

  // Filtered News
  const filteredNews = useMemo(() => {
    if (newsFilter === 'All') return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((n) => n.category === newsFilter);
  }, [newsFilter]);

  // Filtered Events
  const filteredEvents = useMemo(() => {
    if (eventFilter === 'All') return EVENTS_LIST;
    return EVENTS_LIST.filter((e) => e.category === eventFilter);
  }, [eventFilter]);

  // Filtered Gallery
  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  // Global Search Results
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
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      showToast(t.contact.error);
      return;
    }
    showToast(t.contact.success);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  // Primary nav items (kept compact on one line!)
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
      {/* =========================== STICKY HEADER =========================== */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <button onClick={() => navigate('home')} className="text-start focus:outline-none">
            <Batch7Logo />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#0B2B45] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B2B45]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* More Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreMenuOpen((v) => !v)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1 transition-all whitespace-nowrap ${
                  secondaryNav.some((s) => s.id === page)
                    ? 'bg-[#16A6A1]/15 text-[#0B2B45]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B2B45]'
                }`}
              >
                {t.nav.more}
                <ChevronDown className={`w-4 h-4 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreMenuOpen && (
                <div
                  className={`absolute top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 ${
                    isAr ? 'left-0' : 'right-0'
                  }`}
                >
                  {secondaryNav.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          page === item.id
                            ? 'bg-[#F3F8FC] text-[#16A6A1] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Header Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label={t.common.search}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-[#0B2B45] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-[#F3F8FC] hover:bg-[#16A6A1] hover:text-white hover:border-[#16A6A1] text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden p-2 rounded-xl text-[#0B2B45] hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {[...primaryNav, ...secondaryNav].map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-semibold text-start transition-colors ${
                    page === item.id
                      ? 'bg-[#0B2B45] text-white'
                      : 'bg-[#F3F8FC] text-[#0B2B45] hover:bg-slate-200/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* =========================== MAIN CONTENT =========================== */}
      <main onClick={() => moreMenuOpen && setMoreMenuOpen(false)}>
        {/* ------------------------- HOME PAGE ------------------------- */}
        {page === 'home' && (
          <div className="space-y-16 sm:space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#0B2B45] text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(22,166,161,0.28),transparent_55%)]" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-teal-200">
                    <GraduationCap className="w-4 h-4 text-[#16A6A1]" />
                    <span>{t.hero.badge}</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                    {t.hero.title}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                    {t.hero.desc}
                  </p>
                  <p className="text-sm font-semibold text-[#5EEAD4] italic">
                    “{t.slogan}”
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => navigate('library')}
                      className="px-6 py-3 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm shadow-lg shadow-[#16A6A1]/25 flex items-center gap-2 transition-all"
                    >
                      <span>{t.hero.ctaPrimary}</span>
                      <DirArrow className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate('about')}
                      className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all"
                    >
                      {t.hero.ctaSecondary}
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#071D30]">
                    <img
                      src={IMAGES.hero}
                      alt="Batch 7 Dentistry Hero Visual"
                      className="w-full h-auto max-w-full object-cover"
                    />
                    <div className="absolute bottom-3 inset-x-3 bg-[#0B2B45]/80 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#5EEAD4]">Batch 7 • U of K</div>
                        <div className="text-[11px] text-slate-200">{t.sloganEn}</div>
                      </div>
                      <Sparkles className="w-5 h-5 text-[#5EEAD4] shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Stats Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 relative z-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                {[
                  { value: '12', label: t.stats.hubs, icon: Layers, color: 'text-[#16A6A1]' },
                  { value: '6+', label: t.stats.resources, icon: BookOpen, color: 'text-[#0B2B45]' },
                  { value: `${QUIZ_QUESTIONS.length}`, label: t.stats.questions, icon: HelpCircle, color: 'text-[#16A6A1]' },
                  { value: '5', label: t.stats.memories, icon: Award, color: 'text-[#0B2B45]' },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="bg-white rounded-2xl p-4 sm:p-5 shadow-md border border-slate-100 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#F3F8FC] flex items-center justify-center shrink-0">
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <div>
                        <div className="text-2xl font-extrabold text-[#0B2B45]">{stat.value}</div>
                        <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Welcome Intro */}
            <section className="max-w-4xl mx-auto px-4 text-center space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] text-xs font-bold">
                {t.brand}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B45]">
                {t.sections.welcomeTitle}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t.sections.welcomeDesc}
              </p>
            </section>

            {/* Tooth of the Week + Quiz Split Spotlight */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/70 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.sections.toothTitle}
                    </span>
                    <span className="text-xs font-bold text-slate-500 bg-[#F3F8FC] px-3 py-1 rounded-full">
                      FDI: {TOOTH_OF_WEEK_LIST[0].fdi}
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0B2B45]">
                    {isAr ? TOOTH_OF_WEEK_LIST[0].nameAr : TOOTH_OF_WEEK_LIST[0].nameEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isAr ? TOOTH_OF_WEEK_LIST[0].factsAr : TOOTH_OF_WEEK_LIST[0].factsEn}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div className="bg-[#F3F8FC] rounded-2xl p-3.5">
                      <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.roots}</div>
                      <div className="text-sm font-semibold mt-1">{isAr ? TOOTH_OF_WEEK_LIST[0].rootsAr : TOOTH_OF_WEEK_LIST[0].rootsEn}</div>
                    </div>
                    <div className="bg-[#F3F8FC] rounded-2xl p-3.5">
                      <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.canals}</div>
                      <div className="text-sm font-semibold mt-1">{isAr ? TOOTH_OF_WEEK_LIST[0].canalsAr : TOOTH_OF_WEEK_LIST[0].canalsEn}</div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => navigate('tooth')}
                  className="self-start px-5 py-2.5 rounded-xl bg-[#0B2B45] hover:bg-[#123d61] text-white text-sm font-bold flex items-center gap-2 transition-all"
                >
                  <span>{t.common.readMore}</span>
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-5 bg-gradient-to-br from-[#0B2B45] to-[#114063] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#16A6A1]/25 flex items-center justify-center">
                    <HelpCircle className="w-6 h-6 text-[#5EEAD4]" />
                  </div>
                  <h3 className="text-2xl font-extrabold">{t.sections.quizTitle}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{t.sections.quizDesc}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {['Dental Anatomy', 'Endodontics', 'Operative', 'Prosthodontics'].map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate('quiz')}
                  className="w-full py-3 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>{isAr ? 'ابدأ الاختبار الأسبوعي' : 'Start Weekly Quiz'}</span>
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Featured News */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.sections.featuredNews}</h2>
                <button
                  onClick={() => navigate('news')}
                  className="text-sm font-bold text-[#16A6A1] hover:underline flex items-center gap-1"
                >
                  {t.common.viewAll}
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {NEWS_ARTICLES.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => {
                      setPage('news');
                      setActiveArticleId(art.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-xl transition-all flex flex-col"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={art.image}
                        alt={isAr ? art.titleAr : art.titleEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-bold text-[#16A6A1]">{isAr ? art.categoryAr : art.category}</span>
                          <span>{art.date}</span>
                        </div>
                        <h3 className="font-bold text-[#0B2B45] leading-snug group-hover:text-[#16A6A1] transition-colors">
                          {isAr ? art.titleAr : art.titleEn}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {isAr ? art.descAr : art.descEn}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#0B2B45] inline-flex items-center gap-1 pt-1">
                        {t.common.readMore} <DirArrow className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Featured Library Preview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.sections.featuredLib}</h2>
                <button
                  onClick={() => navigate('library')}
                  className="text-sm font-bold text-[#16A6A1] hover:underline flex items-center gap-1"
                >
                  {t.common.viewAll}
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {LIBRARY_RESOURCES.slice(0, 3).map((res) => (
                  <div
                    key={res.id}
                    className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F3F8FC] text-[#0B2B45]">
                          {res.year}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-600">
                          {res.format}
                        </span>
                      </div>
                      <h3 className="font-bold text-[#0B2B45] text-sm leading-snug">
                        {isAr ? res.titleAr : res.titleEn}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {isAr ? res.descAr : res.descEn}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setPage('library');
                        setActiveResource(res);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full py-2 rounded-xl bg-[#F3F8FC] hover:bg-[#16A6A1] hover:text-white text-[#0B2B45] font-bold text-xs transition-all"
                    >
                      {t.library.openResource}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills & Events Compact Row */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#0B2B45]">{t.sections.skillsTitle}</h2>
                  <button onClick={() => navigate('skills')} className="text-xs font-bold text-[#16A6A1] hover:underline">
                    {t.common.viewAll}
                  </button>
                </div>
                <div className="space-y-3">
                  {SKILLS_GUIDES.map((sk) => (
                    <button
                      key={sk.id}
                      onClick={() => setActiveSkill(sk)}
                      className="w-full text-start p-3 rounded-2xl bg-[#F3F8FC] hover:bg-[#e5f0f8] transition-colors flex items-center gap-3.5"
                    >
                      <img src={sk.image} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-[#16A6A1]">{isAr ? sk.levelAr : sk.level}</div>
                        <div className="font-bold text-sm text-[#0B2B45] truncate">{isAr ? sk.titleAr : sk.titleEn}</div>
                        <div className="text-xs text-slate-500 truncate">{isAr ? sk.summaryAr : sk.summaryEn}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#0B2B45]">{t.sections.eventsTitle}</h2>
                  <button onClick={() => navigate('events')} className="text-xs font-bold text-[#16A6A1] hover:underline">
                    {t.common.viewAll}
                  </button>
                </div>
                <div className="space-y-3">
                  {EVENTS_LIST.map((ev) => (
                    <div
                      key={ev.id}
                      className="p-3.5 rounded-2xl border border-slate-100 hover:border-[#16A6A1]/40 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#16A6A1] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{ev.date}</span>
                        </div>
                        <div className="font-bold text-sm text-[#0B2B45] truncate mt-0.5">{isAr ? ev.titleAr : ev.titleEn}</div>
                        <div className="text-xs text-slate-500 truncate">{isAr ? ev.locationAr : ev.locationEn}</div>
                      </div>
                      <button
                        onClick={() => setActiveEvent(ev)}
                        className="px-3 py-1.5 rounded-xl bg-[#F3F8FC] text-xs font-bold text-[#0B2B45] hover:bg-[#0B2B45] hover:text-white transition-colors shrink-0"
                      >
                        {isAr ? 'التفاصيل' : 'Details'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Final CTA */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-gradient-to-r from-[#0B2B45] via-[#0f395c] to-[#16A6A1] text-white p-8 sm:p-12 text-center space-y-4 shadow-lg">
                <h2 className="text-2xl sm:text-3xl font-extrabold">{t.sections.finalCtaTitle}</h2>
                <p className="text-sm sm:text-base text-slate-100 max-w-2xl mx-auto">{t.sections.finalCtaDesc}</p>
                <div className="pt-2">
                  <button
                    onClick={() => navigate('contact')}
                    className="px-7 py-3.5 rounded-xl bg-white text-[#0B2B45] hover:bg-[#F3F8FC] font-extrabold text-sm shadow-md transition-all inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#16A6A1]" />
                    <span>{t.sections.finalCtaBtn}</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------- ABOUT US ------------------------- */}
        {page === 'about' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2B45]">{t.about.title}</h1>
              <p className="text-slate-600">{t.about.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: t.about.whoWeAre, text: t.about.whoWeAreText, icon: GraduationCap },
                { title: t.about.vision, text: t.about.visionText, icon: Eye },
                { title: t.about.mission, text: t.about.missionText, icon: Compass },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#16A6A1]/15 text-[#16A6A1] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-extrabold text-[#0B2B45]">{card.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{card.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/70 shadow-sm space-y-6">
              <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.about.timelineTitle}</h2>
              <div className="space-y-5">
                {TIMELINE_ITEMS.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-16 shrink-0 px-2 py-1.5 rounded-xl bg-[#0B2B45] text-white text-xs font-extrabold text-center">
                      {item.year}
                    </div>
                    <div className="flex-1 pb-5 border-b border-slate-100 last:border-b-0">
                      <h3 className="font-bold text-[#0B2B45]">{isAr ? item.titleAr : item.titleEn}</h3>
                      <p className="text-sm text-slate-600 mt-1">{isAr ? item.descAr : item.descEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ------------------------- COMMUNITY ------------------------- */}
        {page === 'community' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.nav.community}</h1>
              <p className="text-slate-600 text-sm">{t.common.sampleNote}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMMUNITY_PROFILES.map((p) => (
                <div key={p.id} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#0B2B45] to-[#16A6A1] text-white font-extrabold text-lg flex items-center justify-center shadow-md">
                    {p.initials}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3F8FC] text-[#16A6A1]">
                      {p.level}
                    </span>
                    <h3 className="font-bold text-sm text-[#0B2B45] mt-2">{isAr ? p.roleAr : p.roleEn}</h3>
                  </div>
                  <p className="text-xs font-semibold text-[#16A6A1]">{isAr ? p.interestsAr : p.interestsEn}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? p.bioAr : p.bioEn}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ------------------------- DENTAL NEWS ------------------------- */}
        {page === 'news' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            {activeArticle ? (
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm">
                <div className="p-6 sm:p-8 space-y-6">
                  <button
                    onClick={() => setActiveArticleId(null)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16A6A1] hover:underline"
                  >
                    {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                    {t.common.back}
                  </button>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] font-bold">
                        {isAr ? activeArticle.categoryAr : activeArticle.category}
                      </span>
                      <span>{activeArticle.date}</span>
                      <span>• {activeArticle.source}</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B45]">
                      {isAr ? activeArticle.titleAr : activeArticle.titleEn}
                    </h1>
                  </div>
                  <div className="rounded-2xl overflow-hidden max-h-96 bg-slate-100">
                    <img src={activeArticle.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
                    {(isAr ? activeArticle.bodyAr : activeArticle.bodyEn).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.nav.news}</h1>
                    <p className="text-sm text-slate-600 mt-1">{t.common.sampleNote}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Digital Dentistry', 'AI in Dentistry', 'Clinical Education'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setNewsFilter(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          newsFilter === cat
                            ? 'bg-[#0B2B45] text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {cat === 'All' ? t.common.all : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {filteredNews.map((art) => (
                    <article
                      key={art.id}
                      onClick={() => setActiveArticleId(art.id)}
                      className="cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-lg transition-all flex flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                        <img src={art.image} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#16A6A1]">{isAr ? art.categoryAr : art.category}</span>
                            <span className="text-slate-500">{art.date}</span>
                          </div>
                          <h2 className="font-bold text-[#0B2B45] leading-snug">{isAr ? art.titleAr : art.titleEn}</h2>
                          <p className="text-xs text-slate-600 leading-relaxed">{isAr ? art.descAr : art.descEn}</p>
                        </div>
                        <span className="text-xs font-bold text-[#16A6A1] inline-flex items-center gap-1">
                          {t.common.readMore} <DirArrow className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        )}

        {/* ------------------------- DENTAL LIBRARY ------------------------- */}
        {page === 'library' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.library.title}</h1>
              <p className="text-sm text-slate-600">{t.library.subtitle}</p>
            </div>

            {/* Filter Toolbar */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/70 shadow-sm grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3' : 'left-3'}`} />
                <input
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                  placeholder={t.common.search}
                  className={`w-full py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1] ${
                    isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
                  }`}
                />
              </div>

              <select
                value={libYear}
                onChange={(e) => setLibYear(e.target.value)}
                className="py-2.5 px-3 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
              >
                <option value="All">{t.library.year}: {t.common.all}</option>
                {['Year 1', 'Year 2', 'Year 3', 'Year 4'].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>

              <select
                value={libType}
                onChange={(e) => setLibType(e.target.value)}
                className="py-2.5 px-3 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
              >
                <option value="All">{t.library.type}: {t.common.all}</option>
                {['Lecture Notes', 'Study Guide', 'Practical Manual', 'Past Exams', 'Reference'].map((ty) => (
                  <option key={ty} value={ty}>{ty}</option>
                ))}
              </select>

              <button
                onClick={() => setShowSavedOnly((v) => !v)}
                className={`py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  showSavedOnly
                    ? 'bg-[#16A6A1] text-white'
                    : 'bg-[#F3F8FC] border border-slate-200 text-[#0B2B45] hover:bg-slate-100'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{t.library.savedOnly} ({savedIds.length})</span>
              </button>
            </div>

            {/* Results Grid */}
            {filteredLibrary.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/70 space-y-3">
                <p className="text-slate-600 font-medium">{t.common.noResults}</p>
                <button
                  onClick={() => { setLibSearch(''); setLibYear('All'); setLibType('All'); setShowSavedOnly(false); }}
                  className="px-4 py-2 rounded-xl bg-[#0B2B45] text-white text-xs font-bold"
                >
                  {t.common.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredLibrary.map((res) => {
                  const isSaved = savedIds.includes(res.id);
                  return (
                    <div key={res.id} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0B2B45] text-white">{res.year}</span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#16A6A1]/10 text-[#16A6A1]">
                              {isAr ? res.subjectAr : res.subject}
                            </span>
                          </div>
                          <button
                            onClick={() => toggleSaveResource(res.id)}
                            aria-label="Bookmark"
                            className={`p-1.5 rounded-lg transition-colors ${isSaved ? 'text-[#16A6A1] bg-[#16A6A1]/10' : 'text-slate-400 hover:bg-slate-100'}`}
                          >
                            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>
                        <h3 className="font-bold text-[#0B2B45] leading-snug">{isAr ? res.titleAr : res.titleEn}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{isAr ? res.descAr : res.descEn}</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                          <span className="font-bold text-rose-600">{res.format} • {res.pages}</span>
                          <span>{res.updated}</span>
                        </div>
                        <button
                          onClick={() => setActiveResource(res)}
                          className="w-full py-2.5 rounded-xl bg-[#F3F8FC] hover:bg-[#0B2B45] hover:text-white text-[#0B2B45] font-bold text-xs transition-all"
                        >
                          {t.library.openResource}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ------------------------- DENTAL SKILLS ------------------------- */}
        {page === 'skills' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.skills.title}</h1>
              <p className="text-sm text-slate-600">{t.skills.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {SKILLS_GUIDES.map((sk) => (
                <div key={sk.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-lg transition-all flex flex-col">
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img src={sk.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#16A6A1]/10 text-[#16A6A1]">{isAr ? sk.levelAr : sk.level}</span>
                        <span className="text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{sk.duration}</span>
                      </div>
                      <h2 className="text-xl font-extrabold text-[#0B2B45]">{isAr ? sk.titleAr : sk.titleEn}</h2>
                      <p className="text-sm text-slate-600">{isAr ? sk.summaryAr : sk.summaryEn}</p>
                    </div>
                    <button
                      onClick={() => setActiveSkill(sk)}
                      className="self-start px-5 py-2.5 rounded-xl bg-[#0B2B45] hover:bg-[#16A6A1] text-white text-sm font-bold transition-colors"
                    >
                      {t.skills.openGuide}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ------------------------- RESEARCH & INNOVATION ------------------------- */}
        {page === 'research' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/70 shadow-sm">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] text-xs font-bold">
                  <Microscope className="w-3.5 h-3.5" />
                  {t.nav.research}
                </span>
                <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.sections.researchTitle}</h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isAr
                    ? 'مساحة مخصصة لأفكار الأبحاث الطلابية، تطورات الذكاء الاصطناعي، طب الأسنان الرقمي، ومشاريع التخرج داخل كلية طب الأسنان بجامعة كردفان.'
                    : 'Dedicated to student research ideas, AI diagnostics, digital dentistry workflows, and undergraduate thesis collaboration.'}
                </p>
              </div>
              <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-md">
                <img src={IMAGES.digital} alt="Digital dentistry research" className="w-full h-auto object-cover" />
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { titleAr: 'الذكاء الاصطناعي في الأشعة', titleEn: 'AI Caries Detection', descAr: 'مقارنة دقة قراءة الطلاب لصورة الأشعة المجنّحة مع النماذج المساعدة.', descEn: 'Comparing student bitewing accuracy with AI-assisted screening tools.' },
                { titleAr: 'صحة الفم في المجتمع', titleEn: 'Community Oral Health', descAr: 'دراسات مسحية حول الوعي بصحة الفم والوقاية في ولاية شمال كردفان.', descEn: 'Preventive oral hygiene awareness surveys across local schools.' },
                { titleAr: 'المواد السنية الحديثة', titleEn: 'Biomaterials & Composites', descAr: 'تقييم استقرار الألوان وجودة التلميع في حشوات الكومبوزيت النانوية.', descEn: 'Evaluating polish retention and color stability of nanohybrid composites.' },
              ].map((r, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-2.5">
                  <Lightbulb className="w-6 h-6 text-[#16A6A1]" />
                  <h3 className="font-bold text-[#0B2B45]">{isAr ? r.titleAr : r.titleEn}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? r.descAr : r.descEn}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ------------------------- INTERACTIVE QUIZ ------------------------- */}
        {page === 'quiz' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.quiz.title}</h1>
              <p className="text-sm text-slate-600">{t.quiz.subtitle}</p>
            </div>

            {/* Subject Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {['All', 'Dental Anatomy', 'Endodontics', 'Operative', 'Prosthodontics'].map((subj) => (
                <button
                  key={subj}
                  onClick={() => resetQuiz(subj)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    quizSubject === subj
                      ? 'bg-[#0B2B45] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {subj === 'All' ? t.common.all : subj}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-6">
              {!quizSubmitted ? (
                (() => {
                  const q = filteredQuiz[quizIdx];
                  const selected = quizAnswers[q.id];
                  const pct = Math.round(((quizIdx + 1) / filteredQuiz.length) * 100);
                  return (
                    <div className="space-y-6">
                      {/* Progress */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                          <span>{t.quiz.question} {quizIdx + 1} {t.quiz.of} {filteredQuiz.length}</span>
                          <span className="text-[#16A6A1]">{q.subject}</span>
                        </div>
                        <div className="h-2 bg-[#F3F8FC] rounded-full overflow-hidden">
                          <div className="h-full bg-[#16A6A1] transition-all duration-300" style={{ width: `${pct}%` }} />
                        </div>
                      </div>

                      <h2 className="text-lg sm:text-xl font-bold text-[#0B2B45] leading-relaxed">
                        {isAr ? q.questionAr : q.questionEn}
                      </h2>

                      <div className="space-y-3">
                        {(isAr ? q.optionsAr : q.optionsEn).map((opt, i) => {
                          const isChosen = selected === i;
                          return (
                            <button
                              key={i}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: i }))}
                              className={`w-full text-start p-4 rounded-2xl border-2 text-sm font-semibold transition-all flex items-center gap-3 ${
                                isChosen
                                  ? 'border-[#16A6A1] bg-[#16A6A1]/10 text-[#0B2B45]'
                                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                              }`}
                            >
                              <span
                                className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                                  isChosen ? 'bg-[#16A6A1] text-white' : 'bg-[#F3F8FC] text-[#0B2B45]'
                                }`}
                              >
                                {String.fromCharCode(65 + i)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Question dots */}
                      <div className="flex flex-wrap gap-2 justify-center pt-2">
                        {filteredQuiz.map((item, idx) => (
                          <button
                            key={item.id}
                            onClick={() => setQuizIdx(idx)}
                            className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                              idx === quizIdx
                                ? 'bg-[#0B2B45] text-white'
                                : quizAnswers[item.id] !== undefined
                                ? 'bg-[#16A6A1]/20 text-[#0B2B45]'
                                : 'bg-[#F3F8FC] text-slate-500'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        ))}
                      </div>

                      {/* Nav buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                        <button
                          disabled={quizIdx === 0}
                          onClick={() => setQuizIdx((v) => Math.max(0, v - 1))}
                          className="px-4 py-2.5 rounded-xl bg-[#F3F8FC] text-[#0B2B45] font-bold text-sm disabled:opacity-40"
                        >
                          {t.quiz.prev}
                        </button>

                        {quizIdx < filteredQuiz.length - 1 ? (
                          <button
                            onClick={() => setQuizIdx((v) => Math.min(filteredQuiz.length - 1, v + 1))}
                            className="px-5 py-2.5 rounded-xl bg-[#0B2B45] text-white font-bold text-sm"
                          >
                            {t.quiz.next}
                          </button>
                        ) : (
                          <button
                            onClick={() => setQuizSubmitted(true)}
                            className="px-6 py-2.5 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm shadow-md"
                          >
                            {t.quiz.submit}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="space-y-6">
                  <div className="text-center space-y-3 py-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#0B2B45] to-[#16A6A1] text-white flex flex-col items-center justify-center shadow-lg">
                      <span className="text-2xl font-extrabold">
                        {Math.round((quizScore / filteredQuiz.length) * 100)}%
                      </span>
                      <span className="text-[11px] opacity-85">
                        {quizScore}/{filteredQuiz.length}
                      </span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.quiz.scoreTitle}</h2>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <button
                        onClick={() => setQuizReviewMode((v) => !v)}
                        className="px-5 py-2.5 rounded-xl bg-[#0B2B45] text-white text-sm font-bold"
                      >
                        {t.quiz.review}
                      </button>
                      <button
                        onClick={() => resetQuiz()}
                        className="px-5 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-[#0B2B45] text-sm font-bold inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-4 h-4" />
                        {t.quiz.retry}
                      </button>
                    </div>
                  </div>

                  {quizReviewMode && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      {filteredQuiz.map((q, idx) => {
                        const userAns = quizAnswers[q.id];
                        const isCorrect = userAns === q.answer;
                        return (
                          <div key={q.id} className="p-4 rounded-2xl bg-[#F3F8FC] space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-bold text-sm text-[#0B2B45]">
                                {idx + 1}. {isAr ? q.questionAr : q.questionEn}
                              </h3>
                              {isCorrect ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                              ) : (
                                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs font-bold text-emerald-700">
                              {t.quiz.correct}: {(isAr ? q.optionsAr : q.optionsEn)[q.answer]}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              <strong>{t.quiz.explanation}:</strong> {isAr ? q.expAr : q.expEn}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ------------------------- TOOTH OF THE WEEK ------------------------- */}
        {page === 'tooth' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.tooth.title}</h1>
              <p className="text-sm text-slate-600">{t.tooth.subtitle}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {TOOTH_OF_WEEK_LIST.map((tooth) => (
                <button
                  key={tooth.id}
                  onClick={() => { setSelectedToothId(tooth.id); setShowToothAnswer(false); }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    selectedToothId === tooth.id
                      ? 'bg-[#0B2B45] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isAr ? tooth.nameAr : tooth.nameEn} ({tooth.fdi})
                </button>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/70 shadow-sm space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold text-[#16A6A1]">{t.tooth.notation}</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B45] mt-1">
                    {isAr ? activeTooth.nameAr : activeTooth.nameEn}
                  </h2>
                </div>
                <div className="flex gap-2">
                  <div className="bg-[#0B2B45] text-white px-4 py-2 rounded-2xl text-center">
                    <div className="text-[10px] opacity-75">FDI</div>
                    <div className="font-extrabold text-sm">{activeTooth.fdi}</div>
                  </div>
                  <div className="bg-[#16A6A1] text-white px-4 py-2 rounded-2xl text-center">
                    <div className="text-[10px] opacity-85">Universal</div>
                    <div className="font-extrabold text-sm">{activeTooth.universal}</div>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-[#F3F8FC] rounded-2xl p-4">
                  <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.roots}</div>
                  <div className="font-bold text-sm mt-1">{isAr ? activeTooth.rootsAr : activeTooth.rootsEn}</div>
                </div>
                <div className="bg-[#F3F8FC] rounded-2xl p-4">
                  <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.canals}</div>
                  <div className="font-bold text-sm mt-1">{isAr ? activeTooth.canalsAr : activeTooth.canalsEn}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-[#0B2B45]">{t.tooth.surfaces}</h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {(isAr ? activeTooth.featuresAr : activeTooth.featuresEn).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 bg-[#F3F8FC]/60 p-3 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0B2B45] text-white rounded-2xl p-5 space-y-3">
                <div className="text-xs font-bold text-[#5EEAD4]">{t.tooth.quickCheck}</div>
                <p className="text-sm font-semibold">{isAr ? activeTooth.checkQAr : activeTooth.checkQEn}</p>
                {showToothAnswer ? (
                  <p className="text-sm text-[#5EEAD4] font-bold">
                    {isAr ? activeTooth.checkAnsAr : activeTooth.checkAnsEn}
                  </p>
                ) : (
                  <button
                    onClick={() => setShowToothAnswer(true)}
                    className="px-4 py-2 rounded-xl bg-[#16A6A1] text-white text-xs font-bold"
                  >
                    {isAr ? 'إظهار الإجابة' : 'Reveal Answer'}
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ------------------------- EVENTS ------------------------- */}
        {page === 'events' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.sections.eventsTitle}</h1>
              <div className="flex flex-wrap gap-2">
                {['All', 'Workshop', 'Seminar', 'Community'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setEventFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      eventFilter === cat ? 'bg-[#0B2B45] text-white' : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {cat === 'All' ? t.common.all : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {filteredEvents.map((ev) => {
                const reminded = savedEvents.includes(ev.id);
                return (
                  <div key={ev.id} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] font-bold">
                          {isAr ? ev.categoryAr : ev.category}
                        </span>
                        <span className="font-bold text-slate-500">{ev.date}</span>
                      </div>
                      <h3 className="font-bold text-[#0B2B45]">{isAr ? ev.titleAr : ev.titleEn}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{isAr ? ev.descAr : ev.descEn}</p>
                      <div className="text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#16A6A1]" />
                        <span>{isAr ? ev.locationAr : ev.locationEn}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveEvent(ev)}
                        className="flex-1 py-2 rounded-xl bg-[#F3F8FC] text-[#0B2B45] font-bold text-xs hover:bg-[#0B2B45] hover:text-white transition-colors"
                      >
                        {isAr ? 'التفاصيل' : 'Details'}
                      </button>
                      <button
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                          reminded ? 'bg-[#16A6A1] text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {reminded ? t.common.saved : t.common.save}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ------------------------- GALLERY ------------------------- */}
        {page === 'gallery' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.sections.galleryTitle}</h1>
              <div className="flex flex-wrap gap-2">
                {['All', 'Labs', 'Innovation', 'Academic'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      galleryFilter === cat ? 'bg-[#0B2B45] text-white' : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {cat === 'All' ? t.common.all : cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-start bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-bold text-[#16A6A1]">{isAr ? item.categoryAr : item.category}</div>
                    <div className="font-bold text-sm text-[#0B2B45] mt-0.5">{isAr ? item.titleAr : item.titleEn}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ------------------------- CONTACT ------------------------- */}
        {page === 'contact' && (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.contact.title}</h1>
              <p className="text-sm text-slate-600">{t.contact.subtitle}</p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-6">
              <div className="flex flex-wrap gap-2">
                {Object.entries(t.contact.tabs).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setContactTab(key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      contactTab === key ? 'bg-[#0B2B45] text-white' : 'bg-[#F3F8FC] text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.name}</label>
                    <input
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.email}</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.subject}</label>
                  <input
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.message}</label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.submit}</span>
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      {/* =========================== FOOTER =========================== */}
      <footer className="bg-[#0B2B45] text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3 lg:col-span-2">
            <Batch7Logo light />
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">{t.footer.desc}</p>
            <p className="text-xs font-semibold text-[#5EEAD4]">“{t.slogan}”</p>
          </div>
          <div className="space-y-2.5">
            <div className="font-bold text-sm text-white">{t.footer.quickLinks}</div>
            <div className="flex flex-col items-start gap-1.5 text-xs text-slate-300">
              <button onClick={() => navigate('about')} className="hover:text-[#5EEAD4]">{t.nav.about}</button>
              <button onClick={() => navigate('library')} className="hover:text-[#5EEAD4]">{t.nav.library}</button>
              <button onClick={() => navigate('skills')} className="hover:text-[#5EEAD4]">{t.nav.skills}</button>
              <button onClick={() => navigate('quiz')} className="hover:text-[#5EEAD4]">{t.nav.quiz}</button>
            </div>
          </div>
          <div className="space-y-2.5">
            <div className="font-bold text-sm text-white">{t.footer.academic}</div>
            <div className="flex flex-col items-start gap-1.5 text-xs text-slate-300">
              <button onClick={() => navigate('tooth')} className="hover:text-[#5EEAD4]">{t.nav.tooth}</button>
              <button onClick={() => navigate('news')} className="hover:text-[#5EEAD4]">{t.nav.news}</button>
              <button onClick={() => navigate('events')} className="hover:text-[#5EEAD4]">{t.nav.events}</button>
              <button onClick={() => navigate('contact')} className="hover:text-[#5EEAD4]">{t.nav.contact}</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-slate-400">
          {t.footer.rights}
        </div>
      </footer>

      {/* =========================== MODALS =========================== */}
      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B2B45]/60 backdrop-blur-sm p-4 flex items-start justify-center pt-20" onClick={() => setSearchOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <Search className="w-5 h-5 text-[#16A6A1]" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="flex-1 text-sm focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto space-y-2">
              {searchQuery.trim() === '' ? (
                <p className="text-xs text-slate-400 text-center py-6">{t.common.searchPlaceholder}</p>
              ) : globalSearchResults.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">{t.common.noResults}</p>
              ) : (
                globalSearchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={res.action}
                    className="w-full text-start p-3 rounded-xl hover:bg-[#F3F8FC] flex items-center justify-between gap-2"
                  >
                    <span className="text-sm font-semibold text-[#0B2B45]">{res.label}</span>
                    <span className="text-[11px] font-bold text-[#16A6A1] bg-[#16A6A1]/10 px-2 py-0.5 rounded-full shrink-0">
                      {res.type}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Library Resource Modal */}
      {activeResource && (
        <div className="fixed inset-0 z-50 bg-[#0B2B45]/60 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setActiveResource(null)}>
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-[#16A6A1]">{activeResource.year} • {isAr ? activeResource.subjectAr : activeResource.subject}</span>
                <h3 className="text-lg font-extrabold text-[#0B2B45] mt-1">{isAr ? activeResource.titleAr : activeResource.titleEn}</h3>
              </div>
              <button onClick={() => setActiveResource(null)} className="p-1.5 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{isAr ? activeResource.descAr : activeResource.descEn}</p>
            <div className="p-3.5 rounded-2xl bg-[#F3F8FC] text-xs text-slate-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
              <span>{t.library.downloadInfo}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  toggleSaveResource(activeResource.id);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#0B2B45] text-white text-xs font-bold"
              >
                {savedIds.includes(activeResource.id) ? t.common.saved : t.common.save}
              </button>
              <button
                onClick={() => setActiveResource(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skill Guide Modal */}
      {activeSkill && (
        <div className="fixed inset-0 z-50 bg-[#0B2B45]/65 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setActiveSkill(null)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#16A6A1]">{isAr ? activeSkill.levelAr : activeSkill.level} • {activeSkill.duration}</span>
                <h3 className="text-2xl font-extrabold text-[#0B2B45] mt-1">{isAr ? activeSkill.titleAr : activeSkill.titleEn}</h3>
              </div>
              <button onClick={() => setActiveSkill(null)} className="p-1.5 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <img src={activeSkill.image} alt="" className="w-full h-48 object-cover rounded-2xl" />
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-[#0B2B45] mb-1.5">{t.skills.objectives}</h4>
                <ul className="space-y-1 text-slate-700 list-disc list-inside">
                  {(isAr ? activeSkill.objectivesAr : activeSkill.objectivesEn).map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#0B2B45] mb-1.5">{t.skills.tools}</h4>
                <div className="flex flex-wrap gap-2">
                  {(isAr ? activeSkill.toolsAr : activeSkill.toolsEn).map((x, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-[#F3F8FC] text-xs font-semibold">{x}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-bold text-[#0B2B45] mb-1.5">{t.skills.steps}</h4>
                <ol className="space-y-1.5 text-slate-700 list-decimal list-inside">
                  {(isAr ? activeSkill.stepsAr : activeSkill.stepsEn).map((x, i) => <li key={i}>{x}</li>)}
                </ol>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-rose-50 text-rose-800">
                  <h4 className="font-bold text-xs mb-1.5">{t.skills.mistakes}</h4>
                  <ul className="space-y-1 text-xs list-disc list-inside">
                    {(isAr ? activeSkill.mistakesAr : activeSkill.mistakesEn).map((x, i) => <li key={i}>{x}</li>)}
                  </ul>
                </div>
                <div className="p-3.5 rounded-2xl bg-teal-50 text-teal-900">
                  <h4 className="font-bold text-xs mb-1.5">{t.skills.tips}</h4>
                  <ul className="space-y-1 text-xs list-disc list-inside">
                    {(isAr ? activeSkill.tipsAr : activeSkill.tipsEn).map((x, i) => <li key={i}>{x}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {activeEvent && (
        <div className="fixed inset-0 z-50 bg-[#0B2B45]/60 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setActiveEvent(null)}>
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-bold text-[#16A6A1]">{activeEvent.date}</span>
              <button onClick={() => setActiveEvent(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <h3 className="text-xl font-extrabold text-[#0B2B45]">{isAr ? activeEvent.titleAr : activeEvent.titleEn}</h3>
            <p className="text-sm text-slate-600">{isAr ? activeEvent.descAr : activeEvent.descEn}</p>
            <div className="text-xs text-slate-500 flex items-center gap-1.5 bg-[#F3F8FC] p-3 rounded-xl">
              <MapPin className="w-4 h-4 text-[#16A6A1]" />
              <span>{isAr ? activeEvent.locationAr : activeEvent.locationEn}</span>
            </div>
            <button
              onClick={() => toggleSaveEvent(activeEvent.id)}
              className="w-full py-2.5 rounded-xl bg-[#16A6A1] text-white font-bold text-sm"
            >
              {savedEvents.includes(activeEvent.id) ? t.common.saved : t.common.save}
            </button>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
        <div className="fixed inset-0 z-50 bg-[#0B2B45]/90 backdrop-blur-md p-4 flex items-center justify-center" onClick={() => setLightboxIdx(null)}>
          <div className="max-w-3xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between text-white">
              <div className="font-bold text-sm">{isAr ? filteredGallery[lightboxIdx].titleAr : filteredGallery[lightboxIdx].titleEn}</div>
              <button onClick={() => setLightboxIdx(null)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20">
                <X className="w-5 h-5" />
              </button>
            </div>
            <img src={filteredGallery[lightboxIdx].image} alt="" className="w-full max-h-[70vh] object-contain rounded-2xl bg-black/30" />
            <p className="text-xs text-slate-200 text-center">{isAr ? filteredGallery[lightboxIdx].descAr : filteredGallery[lightboxIdx].descEn}</p>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0B2B45] text-white px-5 py-3 rounded-2xl shadow-xl border border-white/15 text-xs sm:text-sm font-semibold flex items-center gap-2 max-w-[90vw]">
          <CheckCircle2 className="w-4 h-4 text-[#5EEAD4] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
