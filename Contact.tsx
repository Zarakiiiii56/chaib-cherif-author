import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Send, Mail, MapPin } from 'lucide-react';
const Contact = () => {
  const {
    t,
    isRTL
  } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully!');
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };
  return <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t.contact.title}
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-lg text-muted-foreground">
              {t.contact.subtitle}
            </p>
          </div>

          <div className={`grid md:grid-cols-2 gap-12 ${isRTL ? 'md:grid-flow-col-dense' : ''}`}>
            {/* Contact Info */}
            <div className="space-y-8">
              <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                <div className="p-3 bg-accent/10 rounded-full">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground">chaib.cherif89@gmail.com</p>
                </div>
              </div>
              
              <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                <div className="p-3 bg-accent/10 rounded-full">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Location</h4>
                  <p className="text-muted-foreground">Algeria</p>
                </div>
              </div>

              <div className="pt-8">
                <blockquote className={`border-l-4 border-accent pl-6 italic text-muted-foreground ${isRTL ? 'border-l-0 border-r-4 pr-6 pl-0' : ''}`}>
                  "Every story is a bridge between hearts, a whisper across time."
                </blockquote>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input type="text" placeholder={t.contact.namePlaceholder} value={formData.name} onChange={e => setFormData({
                ...formData,
                name: e.target.value
              })} required className="bg-background border-border/50 focus:border-accent" />
              </div>
              
              <div>
                <Input type="email" placeholder={t.contact.emailPlaceholder} value={formData.email} onChange={e => setFormData({
                ...formData,
                email: e.target.value
              })} required className="bg-background border-border/50 focus:border-accent" />
              </div>
              
              <div>
                <Textarea placeholder={t.contact.messagePlaceholder} value={formData.message} onChange={e => setFormData({
                ...formData,
                message: e.target.value
              })} required rows={5} className="bg-background border-border/50 focus:border-accent resize-none" />
              </div>
              
              <Button type="submit" variant="default" size="lg" className="w-full gap-2">
                <Send className="w-4 h-4" />
                {t.contact.send}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>;
};
export default Contact;