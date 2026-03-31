import { useState } from 'react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Menu, X } from 'lucide-react';
const Navbar = () => {
  const {
    language,
    setLanguage,
    t,
    isRTL
  } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const languages: {
    code: Language;
    label: string;
  }[] = [{
    code: 'en',
    label: 'EN'
  }, {
    code: 'fr',
    label: 'FR'
  }, {
    code: 'ar',
    label: 'عر'
  }];
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="font-display text-2xl font-bold text-primary tracking-wide">
            C.C.M.E
          </a>

          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center gap-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button onClick={() => scrollTo('home')} className="nav-link">
              {t.nav.home}
            </button>
            <button onClick={() => scrollTo('about')} className="nav-link">
              {t.nav.about}
            </button>
            <button onClick={() => scrollTo('books')} className="nav-link">
              {t.nav.books}
            </button>
            <button onClick={() => scrollTo('contact')} className="nav-link">
              {t.nav.contact}
            </button>
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-1 bg-muted rounded-full p-1">
            {languages.map(lang => <button key={lang.code} onClick={() => setLanguage(lang.code)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${language === lang.code ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                {lang.label}
              </button>)}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && <div className="md:hidden mt-4 pb-4 space-y-4 animate-fade-in">
            <button onClick={() => scrollTo('home')} className="block w-full text-left nav-link py-2">
              {t.nav.home}
            </button>
            <button onClick={() => scrollTo('about')} className="block w-full text-left nav-link py-2">
              {t.nav.about}
            </button>
            <button onClick={() => scrollTo('books')} className="block w-full text-left nav-link py-2">
              {t.nav.books}
            </button>
            <button onClick={() => scrollTo('contact')} className="block w-full text-left nav-link py-2">
              {t.nav.contact}
            </button>
            
            <div className="flex items-center gap-2 pt-4 border-t border-border">
              {languages.map(lang => <button key={lang.code} onClick={() => {
            setLanguage(lang.code);
            setIsOpen(false);
          }} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${language === lang.code ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {lang.label}
                </button>)}
            </div>
          </div>}
      </div>
    </nav>;
};
export default Navbar;