import TerminalWindow from '../TerminalWindow';
import CodeComment from '../CodeComment';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          <span className="text-secondary">function</span>{' '}
          <span className="text-accent">aboutMe</span>
          <span className="text-muted-foreground">()</span>{' '}
          <span className="text-primary">{'{'}</span>
        </h2>

        <TerminalWindow title="about.tsx" className="mb-8">
          <div className="space-y-4 text-base md:text-lg">
            <CodeComment>A passionate developer with 1+ years of experience</CodeComment>
            
            <div className="mt-6">
              <span className="text-secondary">const</span>{' '}
              <span className="text-accent">bio</span>{' '}
              <span className="text-primary">=</span>{' '}
              <span className="text-primary">{'{'}</span>
            </div>
            
            <div className="pl-6 space-y-2">
              <div>
                <span className="text-foreground">location</span>
                <span className="text-primary">:</span>{' '}
                <span className="text-accent">"Delhi, India"</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div>
                <span className="text-foreground">education</span>
                <span className="text-primary">:</span>{' '}
                <span className="text-accent">"B.Tech Computer Science"</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div>
                <span className="text-foreground">experience</span>
                <span className="text-primary">:</span>{' '}
                <span className="text-secondary">1</span>
                <span className="text-muted-foreground">,</span>{' '}
                <CodeComment>years</CodeComment>
              </div>
              <div>
                <span className="text-foreground">passions</span>
                <span className="text-primary">:</span>{' '}
                <span className="text-primary">[</span>
                <span className="text-accent">"open source"</span>
                <span className="text-muted-foreground">, </span>
                <span className="text-accent">"AI/ML"</span>
                <span className="text-muted-foreground">, </span>
                <span className="text-accent">"web3"</span>
                <span className="text-primary">]</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div>
                <span className="text-foreground">currentFocus</span>
                <span className="text-primary">:</span>{' '}
                <span className="text-accent">"Building scalable cloud solutions"</span>
              </div>
            </div>
            
            <div>
              <span className="text-primary">{'}'}</span>
              <span className="text-muted-foreground">;</span>
            </div>

            <div className="mt-8 pt-6 border-t border-primary/20">
              <p className="text-muted-foreground leading-relaxed">
                I'm a software engineer who loves turning complex problems into elegant, 
                user-friendly solutions. When I'm not coding, you'll find me contributing 
                to open-source projects, exploring new technologies, or mentoring 
                aspiring developers.
              </p>
            </div>
          </div>
        </TerminalWindow>

        <div className="text-3xl md:text-4xl font-bold text-primary">{'}'}</div>
      </div>
    </section>
  );
};

export default AboutSection;
