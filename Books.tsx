import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import book1 from '@/assets/les-ombres-dalep.jpg';
import book2 from '@/assets/whispers-beneath-london.png';
import book3 from '@/assets/mantle-of-responsibility.jpeg';
interface Book {
  id: number;
  title: {
    en: string;
    fr: string;
    ar: string;
  };
  year: string;
  cover: string;
  description: {
    en: string;
    fr: string;
    ar: string;
  };
}
const books: Book[] = [{
  id: 1,
  title: {
    en: 'The Shadows of Aleppo',
    fr: 'Les Ombres D\'Alep',
    ar: 'ظلال حلب'
  },
  year: '2024',
  cover: book1,
  description: {
    en: 'A medieval fantasy epic set in the mystical streets of ancient Aleppo.',
    fr: 'Une épopée médiévale fantastique dans les rues mystiques de l\'ancienne Alep.',
    ar: 'ملحمة خيالية من القرون الوسطى تدور في شوارع حلب القديمة الغامضة.'
  }
}, {
  id: 2,
  title: {
    en: 'Whispers Beneath London',
    fr: 'Murmures sous Londres',
    ar: 'همسات تحت لندن'
  },
  year: '2024',
  cover: book2,
  description: {
    en: 'A gripping psychological thriller exploring the dark secrets hidden beneath the city.',
    fr: 'Un thriller psychologique captivant explorant les sombres secrets cachés sous la ville.',
    ar: 'رواية إثارة نفسية مشوقة تستكشف الأسرار المظلمة المخبأة تحت المدينة.'
  }
}, {
  id: 3,
  title: {
    en: 'Humankind: The Mantle of Responsibility',
    fr: 'Humanité : Le Manteau de la Responsabilité',
    ar: 'البشرية: عباءة المسؤولية'
  },
  year: '2024',
  cover: book3,
  description: {
    en: 'A speculative fiction exploring humanity\'s power to shape the future.',
    fr: 'Une fiction spéculative explorant le pouvoir de l\'humanité à façonner l\'avenir.',
    ar: 'خيال تأملي يستكشف قدرة البشرية على تشكيل المستقبل.'
  }
}];
const Books = () => {
  const {
    t,
    language,
    isRTL
  } = useLanguage();
  return <section id="books" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t.books.title}
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map(book => <div key={book.id} className="group relative bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              {/* Book Cover */}
              <div className="aspect-[2/3] overflow-hidden">
                <img src={book.cover} alt={book.title[language]} className="w-full h-full transition-transform duration-700 group-hover:scale-110 object-contain" />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content */}
              <div className={`absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ${isRTL ? 'text-right' : ''}`}>
                <p className="text-accent text-sm font-medium mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {book.year}
                </p>
                <h3 className="font-display text-xl font-bold text-primary-foreground mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                  {book.title[language]}
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {book.description[language]}
                </p>
                <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  {t.books.readMore}
                </Button>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Books;