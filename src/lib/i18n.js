import { createContext, useContext, useState, useEffect, createElement } from "react";

// Supported languages (code -> label, rtl flag)
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "bn", label: "বাংলা" },
  { code: "hi", label: "हिन्दी" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "ar", label: "العربية", rtl: true },
  { code: "zh", label: "中文" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "pt", label: "Português" },
  { code: "ru", label: "Русский" },
  { code: "it", label: "Italiano" },
  { code: "tr", label: "Türkçe" },
];

export function getStoredLang() {
  try {
    return localStorage.getItem("ayan_lang") || "en";
  } catch {
    return "en";
  }
}

export function applyLang(code) {
  const lang = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  if (typeof document !== "undefined") {
    document.documentElement.lang = code;
    document.documentElement.dir = lang.rtl ? "rtl" : "ltr";
  }
}

// Translations. Keys shared across the chrome are translated for every
// language; deeper settings/home strings are translated for the major
// languages and fall back to English otherwise.
const translations = {
  en: {
    "nav.home": "Home", "nav.work": "Work", "nav.services": "Services",
    "nav.praise": "Praise", "nav.awards": "Awards", "nav.profile": "Profile", "nav.contact": "Contact",
    "fa.support": "SUPPORT", "fa.close": "CLOSE",
    "welcome.enter": "ENTER PORTFOLIO", "welcome.skip": "Skip intro →",
    "common.viewWork": "VIEW WORK", "common.hireMe": "HIRE ME", "common.scroll": "SCROLL", "common.available": "AVAILABLE FOR WORK",
    "welcome.h1": "THE FUTURE", "welcome.h2": "IS BUILT", "welcome.h3": "BY HUMANS",
    "welcome.body": "Explore a curated collection of immersive digital experiences, crafted at the edge of design and engineering.",
    "settings.title": "SETTINGS", "settings.subtitle": "Customize your experience",
    "settings.appearance": "APPEARANCE", "settings.darkMode": "Dark Mode", "settings.language": "Language",
    "settings.motion": "MOTION", "settings.animations": "Animations", "settings.reduceMotion": "Reduce Motion",
    "settings.about": "ABOUT", "settings.version": "Version", "settings.sourceCode": "Source Code", "settings.adminPanel": "ADMIN PANEL",
    "settings.madeWith": "Made with", "settings.by": "by",
    "home.metrics": "METRICS", "home.work": "WORK", "home.skills": "SKILLS", "home.journey": "JOURNEY",
    "home.gallery": "GALLERY", "home.voices": "VOICES", "home.letsBuild": "LET'S BUILD",
    "home.exploreSkills": "EXPLORE SKILLS", "home.viewAll": "View all", "home.startConversation": "START A CONVERSATION",
    "home.certificates": "CERTIFICATES",
  },
  bn: {
    "nav.home": "হোম", "nav.work": "কাজ", "nav.services": "সেবা",
    "nav.praise": "প্রশংশা", "nav.awards": "পুরস্কার", "nav.profile": "প্রোফাইল", "nav.contact": "যোগাযোগ",
    "fa.support": "সাপোর্ট", "fa.close": "বন্ধ করুন",
    "welcome.enter": "পোর্টফোলিও দেখুন", "welcome.skip": "স্কিপ →",
    "common.viewWork": "কাজ দেখুন", "common.hireMe": "আমাকে নিয়োগ করুন", "common.scroll": "স্ক্রল", "common.available": "কাজের জন্য উপলব্ধ",
    "welcome.h1": "ভবিষ্যৎ", "welcome.h2": "তৈরি হয়", "welcome.h3": "মানুষের দ্বারা",
    "welcome.body": "ডিজাইন ও ইঞ্জিনিয়ারিংয়ের সীমনায় তৈরি নিমজ্জিত ডিজিটাল অভিজ্ঞতার একটি সংকলন দেখুন।",
    "settings.title": "সেটিংস", "settings.subtitle": "আপনার অভিজ্ঞতা কাস্টমাইজ করুন",
    "settings.appearance": "উপস্থিতি", "settings.darkMode": "ডার্ক মোড", "settings.language": "ভাষা",
    "settings.motion": "মোশন", "settings.animations": "অ্যানিমেশন", "settings.reduceMotion": "মোশন কমান",
    "settings.about": "সম্পর্কে", "settings.version": "ভার্সন", "settings.sourceCode": "সোর্স কোড", "settings.adminPanel": "অ্যাডমিন প্যানেল",
    "settings.madeWith": "তৈরি", "settings.by": "দিয়ে",
    "home.metrics": "মেট্রিক্স", "home.work": "কাজ", "home.skills": "স্কিল", "home.journey": "যাত্রা",
    "home.gallery": "গ্যালারি", "home.voices": "মতামত", "home.letsBuild": "চলুন বানাই",
    "home.exploreSkills": "স্কিল দেখুন", "home.viewAll": "সব দেখুন", "home.startConversation": "কথা শুরু করুন",
    "home.certificates": "সার্টিফিকেট",
  },
  hi: {
    "nav.home": "होम", "nav.work": "काम", "nav.services": "सेवाएं",
    "nav.praise": "प्रशंसा", "nav.awards": "पुरस्कार", "nav.profile": "प्रोफ़ाइल", "nav.contact": "संपर्क",
    "fa.support": "सहायता", "fa.close": "बंद करें",
    "welcome.enter": "पोर्टफोलियो देखें", "welcome.skip": "छोड़ें →",
    "common.viewWork": "काम देखें", "common.hireMe": "मुझे काम पर रखें", "common.scroll": "स्क्रॉल", "common.available": "काम के लिए उपलब्ध",
    "welcome.h1": "भविष्य", "welcome.h2": "बनता है", "welcome.h3": "इंसानों से",
    "welcome.body": "डिज़ाइन और इंजीनियरिंग के किनारे पर बने इमर्सिव डिजिटल अनुभवों का एक संग्रह देखें।",
    "settings.title": "सेटिंग्स", "settings.subtitle": "अपना अनुभव कस्टमाइज़ करें",
    "settings.appearance": "रूप", "settings.darkMode": "डार्क मोड", "settings.language": "भाषा",
    "settings.motion": "मोशन", "settings.animations": "एनिमेशन", "settings.reduceMotion": "मोशन कम करें",
    "settings.about": "बारे में", "settings.version": "संस्करण", "settings.sourceCode": "सोर्स कोड", "settings.adminPanel": "एडमिन पैनल",
    "settings.madeWith": "बनाया गया", "settings.by": "द्वारा",
  },
  es: {
    "nav.home": "Inicio", "nav.work": "Trabajo", "nav.services": "Servicios",
    "nav.praise": "Elogios", "nav.awards": "Premios", "nav.profile": "Perfil", "nav.contact": "Contacto",
    "fa.support": "SOPORTE", "fa.close": "CERRAR",
    "welcome.enter": "ENTRAR AL PORTAFOLIO", "welcome.skip": "Saltar intro →",
    "common.viewWork": "VER TRABAJO", "common.hireMe": "CONTRATARME", "common.scroll": "DESPLAZAR", "common.available": "DISPONIBLE PARA TRABAJO",
    "welcome.h1": "EL FUTURO", "welcome.h2": "SE CONSTRUYE", "welcome.h3": "POR HUMANOS",
    "welcome.body": "Explora una colección curada de experiencias digitales inmersivas, creadas en el límite entre diseño e ingeniería.",
    "settings.title": "AJUSTES", "settings.subtitle": "Personaliza tu experiencia",
    "settings.appearance": "APARIENCIA", "settings.darkMode": "Modo oscuro", "settings.language": "Idioma",
    "settings.motion": "MOVIMIENTO", "settings.animations": "Animaciones", "settings.reduceMotion": "Reducir movimiento",
    "settings.about": "ACERCA DE", "settings.version": "Versión", "settings.sourceCode": "Código fuente", "settings.adminPanel": "PANEL DE ADMIN",
    "settings.madeWith": "Hecho con", "settings.by": "por",
  },
  fr: {
    "nav.home": "Accueil", "nav.work": "Travaux", "nav.services": "Services",
    "nav.praise": "Éloges", "nav.awards": "Prix", "nav.profile": "Profil", "nav.contact": "Contact",
    "fa.support": "ASSISTANCE", "fa.close": "FERMER",
    "welcome.enter": "ENTRER DANS LE PORTFOLIO", "welcome.skip": "Passer l'intro →",
    "common.viewWork": "VOIR LE TRAVAIL", "common.hireMe": "ME RECRUTER", "common.scroll": "DÉFILER", "common.available": "DISPONIBLE POUR TRAVAILLER",
    "welcome.h1": "LE FUTUR", "welcome.h2": "EST CONSTRUIT", "welcome.h3": "PAR LES HUMAINS",
    "welcome.body": "Explorez une collection d'expériences numériques immersives, façonnées à la frontière du design et de l'ingénierie.",
    "settings.title": "PARAMÈTRES", "settings.subtitle": "Personnalisez votre expérience",
    "settings.appearance": "APPARENCE", "settings.darkMode": "Mode sombre", "settings.language": "Langue",
    "settings.motion": "ANIMATION", "settings.animations": "Animations", "settings.reduceMotion": "Réduire le mouvement",
    "settings.about": "À PROPOS", "settings.version": "Version", "settings.sourceCode": "Code source", "settings.adminPanel": "PANNEAU D'ADMIN",
    "settings.madeWith": "Fait avec", "settings.by": "par",
  },
  de: {
    "nav.home": "Start", "nav.work": "Arbeit", "nav.services": "Leistungen",
    "nav.praise": "Lob", "nav.awards": "Preise", "nav.profile": "Profil", "nav.contact": "Kontakt",
    "fa.support": "SUPPORT", "fa.close": "SCHLIESSEN",
    "welcome.enter": "PORTFOLIO ÖFFNEN", "welcome.skip": "Intro überspringen →",
    "common.viewWork": "ARBEIT ANSEHEN", "common.hireMe": "MICH ANSTELLEN", "common.scroll": "SCROLLEN", "common.available": "VERFÜGBAR FÜR ARBEIT",
    "welcome.h1": "DIE ZUKUNFT", "welcome.h2": "WIRD GEBAUT", "welcome.h3": "VON MENSCHEN",
    "welcome.body": "Entdecke eine kuratierte Sammlung immersiver digitaler Erlebnisse, geschaffen an der Grenze von Design und Engineering.",
    "settings.title": "EINSTELLUNGEN", "settings.subtitle": "Passe deine Erfahrung an",
    "settings.appearance": "ERSCHEINUNGSBILD", "settings.darkMode": "Dunkelmodus", "settings.language": "Sprache",
    "settings.motion": "BEWEGUNG", "settings.animations": "Animationen", "settings.reduceMotion": "Bewegung reduzieren",
    "settings.about": "ÜBER", "settings.version": "Version", "settings.sourceCode": "Quellcode", "settings.adminPanel": "ADMIN-PANEL",
    "settings.madeWith": "Erstellt mit", "settings.by": "von",
  },
  ar: {
    "nav.home": "الرئيسية", "nav.work": "أعمال", "nav.services": "خدمات",
    "nav.praise": "ثناء", "nav.awards": "جوائز", "nav.profile": "الملف", "nav.contact": "اتصال",
    "fa.support": "دعم", "fa.close": "إغلاق",
    "welcome.enter": "ادخل إلى الأعمال", "welcome.skip": "تخطي ←",
    "common.viewWork": "عرض الأعمال", "common.hireMe": "وظفني", "common.scroll": "تمرير", "common.available": "متاح للعمل",
    "welcome.h1": "المستقبل", "welcome.h2": "يُبنى", "welcome.h3": "بالبشر",
    "welcome.body": "استكشف مجموعة منسقة من التجارب الرقمية الغامرة، صُنعت عند حدود التصميم والهندسة.",
    "settings.title": "الإعدادات", "settings.subtitle": "خصص تجربتك",
    "settings.appearance": "المظهر", "settings.darkMode": "الوضع الداكن", "settings.language": "اللغة",
    "settings.motion": "الحركة", "settings.animations": "الرسوم المتحركة", "settings.reduceMotion": "تقليل الحركة",
    "settings.about": "حول", "settings.version": "الإصدار", "settings.sourceCode": "الكود المصدري", "settings.adminPanel": "لوحة الإدارة",
    "settings.madeWith": "صُنع بـ", "settings.by": "بواسطة",
  },
  zh: {
    "nav.home": "首页", "nav.work": "作品", "nav.services": "服务",
    "nav.praise": "赞誉", "nav.awards": "奖项", "nav.profile": "简介", "nav.contact": "联系",
    "fa.support": "支持", "fa.close": "关闭",
    "welcome.enter": "进入作品集", "welcome.skip": "跳过 →",
    "common.viewWork": "查看作品", "common.hireMe": "雇佣我", "common.scroll": "滚动", "common.available": "可接活",
  },
  ja: {
    "nav.home": "ホーム", "nav.work": "仕事", "nav.services": "サービス",
    "nav.praise": "称賛", "nav.awards": "アワード", "nav.profile": "プロフィール", "nav.contact": "コンタクト",
    "fa.support": "サポート", "fa.close": "閉じる",
    "welcome.enter": "ポートフォリオへ", "welcome.skip": "スキップ →",
    "common.viewWork": "仕事を見る", "common.hireMe": "雇用して", "common.scroll": "スクロール", "common.available": "仕事受付中",
  },
  ko: {
    "nav.home": "홈", "nav.work": "작업", "nav.services": "서비스",
    "nav.praise": "찬사", "nav.awards": "수상", "nav.profile": "프로필", "nav.contact": "연락처",
    "fa.support": "지원", "fa.close": "닫기",
    "welcome.enter": "포트폴리오 입력", "welcome.skip": "건너뛰기 →",
    "common.viewWork": "작업 보기", "common.hireMe": "고용하기", "common.scroll": "스크롤", "common.available": "작업 가능",
  },
  pt: {
    "nav.home": "Início", "nav.work": "Trabalho", "nav.services": "Serviços",
    "nav.praise": "Elogios", "nav.awards": "Prêmios", "nav.profile": "Perfil", "nav.contact": "Contato",
    "fa.support": "SUPORTE", "fa.close": "FECHAR",
    "welcome.enter": "ENTRAR NO PORTFÓLIO", "welcome.skip": "Pular intro →",
    "common.viewWork": "VER TRABALHO", "common.hireMe": "CONTRATAR-ME", "common.scroll": "ROLAR", "common.available": "DISPONÍVEL PARA TRABALHO",
  },
  ru: {
    "nav.home": "Главная", "nav.work": "Работы", "nav.services": "Услуги",
    "nav.praise": "Отзывы", "nav.awards": "Награды", "nav.profile": "Профиль", "nav.contact": "Контакты",
    "fa.support": "ПОДДЕРЖКА", "fa.close": "ЗАКРЫТЬ",
    "welcome.enter": "ВОЙТИ В ПОРТФОЛИО", "welcome.skip": "Пропустить →",
    "common.viewWork": "СМОТРЕТЬ РАБОТЫ", "common.hireMe": "НАНЯТЬ МЕНЯ", "common.scroll": "ПРОКРУТКА", "common.available": "ДОСТУПЕН ДЛЯ РАБОТЫ",
  },
  it: {
    "nav.home": "Home", "nav.work": "Lavoro", "nav.services": "Servizi",
    "nav.praise": "Elogi", "nav.awards": "Premi", "nav.profile": "Profilo", "nav.contact": "Contatti",
    "fa.support": "SUPPORTO", "fa.close": "CHIUDI",
    "welcome.enter": "ENTRA NEL PORTFOLIO", "welcome.skip": "Salta intro →",
    "common.viewWork": "VEDI LAVORO", "common.hireMe": "ASSUMIMI", "common.scroll": "SCORRI", "common.available": "DISPONIBILE PER LAVORO",
  },
  tr: {
    "nav.home": "Ana Sayfa", "nav.work": "İşler", "nav.services": "Hizmetler",
    "nav.praise": "Övgü", "nav.awards": "Ödüller", "nav.profile": "Profil", "nav.contact": "İletişim",
    "fa.support": "DESTEK", "fa.close": "KAPAT",
    "welcome.enter": "PORTFÖLYEYE GİR", "welcome.skip": "Geç →",
    "common.viewWork": "İŞLERİ GÖR", "common.hireMe": "BENİ İŞE AL", "common.scroll": "KAYDIR", "common.available": "İŞE AÇIK",
  },
};

const I18nContext = createContext({ lang: "en", t: (k) => k, setLang: () => {} });

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(getStoredLang());
  useEffect(() => {
    applyLang(lang);
    try {
      localStorage.setItem("ayan_lang", lang);
    } catch {}
  }, [lang]);

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;
  const setLang = (code) => setLangState(code);

  return createElement(I18nContext.Provider, { value: { lang, t, setLang } }, children);
}

export const useI18n = () => useContext(I18nContext);