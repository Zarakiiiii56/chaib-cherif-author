import { useLanguage } from '@/contexts/LanguageContext';
const Footer = () => {
  const {
    t
  } = useLanguage();
  const currentYear = new Date().getFullYear();
  return <footer className="py-8 bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-display text-2xl font-bold tracking-wide">
            CHAIB CHERIF Mohamed Elyamine   
          </div>
          
          <p className="text-primary-foreground/70 text-sm">
            © {currentYear} CHAIB CHERIF Mohamed Elyamine. {t.footer.rights}
          </p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors" aria-label="Goodreads">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.43 23.995c-3.608-.208-6.274-2.077-6.448-5.078.695.007 1.375-.013 2.07-.006.224 1.342 1.065 2.43 2.683 3.026 1.356.496 2.86.42 4.06-.263.833-.474 1.457-1.244 1.68-2.201.252-1.09.29-2.212.276-3.327-.012-.94.022-1.883-.015-2.823-.102.064-.14.178-.2.27-.861 1.41-2.316 2.173-3.964 2.286-1.8.123-3.52-.274-4.87-1.517C4.939 13.045 4.342 11.27 4.25 9.392c-.128-2.61.534-4.97 2.497-6.776C8.326 1.12 10.29.447 12.502.458c1.723.008 3.365.488 4.684 1.692.09.082.144.159.216.298v-1.5h2.082v14.63c-.014 1.26-.104 2.531-.442 3.757-.526 1.916-1.752 3.294-3.622 3.97-1.31.503-2.7.56-4 .69zM4.912 9.018c.016 1.276.226 2.508.92 3.608.845 1.346 2.094 2.04 3.664 2.137 1.482.09 2.78-.345 3.795-1.478.932-1.036 1.31-2.31 1.404-3.662.093-1.35-.1-2.688-.744-3.93-.86-1.66-2.27-2.556-4.134-2.627-1.74-.066-3.18.59-4.206 2.007-.745 1.027-1.088 2.207-1.098 3.579l.4.366z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;