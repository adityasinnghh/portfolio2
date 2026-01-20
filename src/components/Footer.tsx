import { Heart, Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-primary/20">
      <div className="container max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground text-sm mt-2">
              <span className="text-terminal-dim">© {currentYear} Piyush Singh. All rights reserved.</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/piyush-tech1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/piyush-singh-bb838828b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-secondary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/piyushpunarjanam?igsh=MTZnY3VmdWgxNXAyZg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Twitter"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <code className="text-xs text-terminal-dim">
            {'> '}<span className="cursor-blink">process.exit(0)</span>
          </code>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
