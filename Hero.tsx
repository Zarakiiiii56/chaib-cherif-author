import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const { t } = useLanguage();

  const scrollToBooks = () => {
    const element = document.getElementById('books');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/20" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float-delayed" />
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent-foreground/70 text-lg md:text-xl mb-4 animate-fade-in font-light tracking-widest uppercase">
            {t.hero.greeting}
          </p>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 animate-slide-up">
            {t.hero.name}
          </h1>
          
          <div className="w-24 h-1 bg-accent mx-auto mb-6 animate-scale-in" />
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 animate-fade-in-delayed font-light italic">
            {t.hero.tagline}
          </p>
          
          <Button
            onClick={scrollToBooks}
            variant="hero"
            size="lg"
            className="animate-fade-in-delayed-2"
          >
            {t.hero.cta}
          </Button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
