import { useLanguage } from '@/contexts/LanguageContext';
import authorImage from '@/assets/author-portrait.jpg';
const About = () => {
  const {
    t,
    isRTL
  } = useLanguage();
  return <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          {/* Image */}
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-lg rotate-3" />
              <img alt="Author portrait" className="relative rounded-lg shadow-2xl w-full max-w-md mx-auto object-cover aspect-[3/4]" src="/lovable-uploads/30a525bc-e967-4835-a2af-f1285186cf26.jpg" />
            </div>
          </div>
          
          {/* Content */}
          <div className="lg:w-1/2">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              {t.about.title}
            </h2>
            
            <div className="w-16 h-1 bg-accent mb-8" />
            
            <div className="space-y-6">
              {t.about.description.map((paragraph, index) => <p key={index} className="text-lg text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>)}
            </div>
            
            {/* Stats */}
            <div className={`grid grid-cols-3 gap-8 mt-12 ${isRTL ? 'text-right' : ''}`}>
              <div>
                <p className="font-display text-4xl font-bold text-accent">3</p>
                <p className="text-sm text-muted-foreground mt-1">Novels</p>
              </div>
              <div>
                <p className="font-display text-4xl font-bold text-accent">3</p>
                <p className="text-sm text-muted-foreground mt-1">Languages</p>
              </div>
              <div>
                <p className="font-display text-4xl font-bold text-accent">0</p>
                <p className="text-sm text-muted-foreground mt-1">Awards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;