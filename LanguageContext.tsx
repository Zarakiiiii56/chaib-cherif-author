import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr' | 'ar';

interface Translations {
  nav: {
    home: string;
    about: string;
    books: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    tagline: string;
    cta: string;
  };
  about: {
    title: string;
    description: string[];
  };
  books: {
    title: string;
    readMore: string;
  };
  contact: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    send: string;
  };
  footer: {
    rights: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      books: 'Books',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Welcome to the world of',
      name: 'CHAIB CHERIF Mohamed Elyamine',
      tagline: 'Novelist',
      cta: 'Discover My Books',
    },
    about: {
      title: 'About the Author',
      description: [
        'Born between cultures, I weave stories that bridge worlds. My novels explore the depths of human emotion, cultural identity, and the timeless search for belonging. I am passionate about history, psychology, and civilizations, finding inspiration for my storytelling in the intricate patterns of human thought and the rich tapestry of the past.',
        'My novels traverse a wide spectrum, from richly detailed historical epics and immersive fantasies to gripping psychological thrillers. I also explore the human condition and societal truths through speculative fiction.',
      ],
    },
    books: {
      title: 'My Works',
      readMore: 'Read More',
    },
    contact: {
      title: 'Get in Touch',
      subtitle: 'For inquiries, collaborations, or just to say hello',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email',
      messagePlaceholder: 'Your Message',
      send: 'Send Message',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      books: 'Livres',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Bienvenue dans l\'univers de',
      name: 'CHAIB CHERIF Mohamed Elyamine',
      tagline: 'Romancier',
      cta: 'Découvrir Mes Livres',
    },
    about: {
      title: 'À Propos de l\'Auteur',
      description: [
        'Né entre les cultures, je tisse des histoires qui relient les mondes. Mes romans explorent les profondeurs de l\'émotion humaine, l\'identité culturelle et la quête intemporelle d\'appartenance. Je suis passionné par l\'histoire, la psychologie et les civilisations, trouvant l\'inspiration pour mes récits dans les schémas complexes de la pensée humaine et la riche tapisserie du passé.',
        'Mes romans couvrent un large spectre, des épopées historiques richement détaillées et des fantaisies immersives aux thrillers psychologiques captivants. J\'explore également la condition humaine et les vérités sociétales à travers la fiction spéculative.',
      ],
    },
    books: {
      title: 'Mes Œuvres',
      readMore: 'En Savoir Plus',
    },
    contact: {
      title: 'Me Contacter',
      subtitle: 'Pour toute demande, collaboration ou simplement dire bonjour',
      namePlaceholder: 'Votre Nom',
      emailPlaceholder: 'Votre Email',
      messagePlaceholder: 'Votre Message',
      send: 'Envoyer',
    },
    footer: {
      rights: 'Tous droits réservés.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      books: 'الكتب',
      contact: 'اتصل',
    },
    hero: {
      greeting: 'مرحباً بكم في عالم',
      name: 'شايب الشريف محمد اليمين',
      tagline: 'روائي',
      cta: 'اكتشف كتبي',
    },
    about: {
      title: 'عن الكاتب',
      description: [
        'ولدت بين الثقافات، أنسج قصصاً تربط بين العوالم. رواياتي تستكشف أعماق المشاعر الإنسانية والهوية الثقافية والبحث الأزلي عن الانتماء. أنا شغوف بالتاريخ وعلم النفس والحضارات، وأجد الإلهام لقصصي في الأنماط المعقدة للفكر البشري ونسيج الماضي الغني.',
        'رواياتي تمتد عبر طيف واسع، من الملاحم التاريخية الغنية بالتفاصيل والخيال الغامر إلى الإثارة النفسية المشوقة. كما أستكشف الحالة الإنسانية والحقائق المجتمعية من خلال الخيال التأملي.',
      ],
    },
    books: {
      title: 'أعمالي',
      readMore: 'اقرأ المزيد',
    },
    contact: {
      title: 'تواصل معي',
      subtitle: 'للاستفسارات أو التعاون أو مجرد إلقاء التحية',
      namePlaceholder: 'اسمك',
      emailPlaceholder: 'بريدك الإلكتروني',
      messagePlaceholder: 'رسالتك',
      send: 'إرسال',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة.',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    t: translations[language],
    isRTL: language === 'ar',
  };

  return (
    <LanguageContext.Provider value={value}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen">
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
