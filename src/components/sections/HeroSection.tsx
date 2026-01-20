import TypingText from '../TypingText';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const HeroSection = () => {
  const roles = [
    'Full Stack Developer',
    'Software Engineer',
    'Problem Solver',
    'Code Architect',
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center grid-pattern overflow-hidden">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-scan" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Terminal prompt */}
          <div className="mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <span className="text-muted-foreground">guest@portfolio</span>
            <span className="text-primary">:</span>
            <span className="text-secondary">~</span>
            <span className="text-primary">$</span>
            <span className="ml-2 text-foreground">./introduce.sh</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <span className="text-muted-foreground">{'{ '}</span>
            <span className="text-glow">Hello, World!</span>
            <span className="text-muted-foreground">{' }'}</span>
          </h1>

          {/* Name */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <span className="text-secondary">const</span>{' '}
            <span className="text-accent">developer</span>{' '}
            <span className="text-primary">=</span>{' '}
            <span className="text-foreground">"Piyush Singh"</span>
            <span className="text-muted-foreground">;</span>
          </h2>

          {/* Role with typing effect */}
          <div className="text-xl md:text-2xl mb-8 h-12 opacity-0 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <span className="text-muted-foreground">{'> '}</span>
            <TypingText texts={roles} className="text-foreground" />
          </div>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mb-12 leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: '1s' }}>
            <span className="text-secondary">/*</span> Crafting elegant solutions through clean code.
            Passionate about building scalable applications and turning complex problems into simple, 
            beautiful interfaces. <span className="text-secondary">*/</span>
          </p>

          {/* Social links */}
          <div className="flex gap-4 mb-16 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
            <a
              href="https://github.com/piyush-tech1"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-primary/30 rounded hover:bg-primary/10 hover:box-glow transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 text-primary" />
            </a>
            <a
              href="https://www.linkedin.com/in/piyush-singh-bb838828b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-secondary/30 rounded hover:bg-secondary/10 hover:box-glow-secondary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-secondary" />
            </a>
            <a
              href="mailto:queriespiyush1234@gmail.com"
              className="p-3 border border-accent/30 rounded hover:bg-accent/10 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-6 h-6 text-accent" />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: '1.4s' }}>
          <div className="flex flex-col items-center gap-2 animate-float">
            <span className="text-sm text-muted-foreground">scroll.down()</span>
            <ChevronDown className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
