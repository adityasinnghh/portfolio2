import { useState } from 'react';
import TerminalWindow from '../TerminalWindow';
import { Send, Terminal } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-muted/20">
      <div className="container max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-secondary">class</span>{' '}
          <span className="text-accent">Contact</span>{' '}
          <span className="text-secondary">extends</span>{' '}
          <span className="text-foreground">Connection</span>{' '}
          <span className="text-primary">{'{'}</span>
        </h2>

        <p className="text-muted-foreground mb-12 text-lg">
          {'// '} Let's build something amazing together
        </p>

        <TerminalWindow title="contact.sh">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-primary text-2xl mb-4">✓ Message sent successfully!</div>
              <p className="text-muted-foreground">
                Thanks for reaching out. I'll get back to you soon!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2">
                  <span className="text-secondary">const</span>{' '}
                  <span className="text-foreground">name</span>{' '}
                  <span className="text-primary">=</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-input border border-primary/30 rounded focus:border-primary focus:outline-none focus:box-glow transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder='"Your Name"'
                />
              </div>

              <div>
                <label className="block mb-2">
                  <span className="text-secondary">const</span>{' '}
                  <span className="text-foreground">email</span>{' '}
                  <span className="text-primary">=</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-input border border-primary/30 rounded focus:border-primary focus:outline-none focus:box-glow transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder='"your@email.com"'
                />
              </div>

              <div>
                <label className="block mb-2">
                  <span className="text-secondary">const</span>{' '}
                  <span className="text-foreground">message</span>{' '}
                  <span className="text-primary">=</span>{' '}
                  <span className="text-muted-foreground">`</span>
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-input border border-primary/30 rounded focus:border-primary focus:outline-none focus:box-glow transition-all text-foreground placeholder:text-muted-foreground resize-none"
                  placeholder="Your message here..."
                />
                <span className="text-muted-foreground">`</span>
                <span className="text-muted-foreground">;</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary/10 border border-primary text-primary font-semibold rounded hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed animate-pulse-glow"
              >
                {isSubmitting ? (
                  <>
                    <Terminal className="w-5 h-5 animate-spin" />
                    <span>sending.message()...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>await sendMessage()</span>
                  </>
                )}
              </button>
            </form>
          )}
        </TerminalWindow>

        <div className="text-3xl md:text-4xl font-bold text-primary mt-8">{'}'}</div>
      </div>
    </section>
  );
};

export default ContactSection;
