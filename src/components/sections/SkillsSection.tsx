import GlowBadge from '../GlowBadge';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'languages',
      skills: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust'],
      variant: 'primary' as const,
    },
    {
      title: 'frontend',
      skills: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Three.js'],
      variant: 'secondary' as const,
    },
    {
      title: 'backend',
      skills: ['Node.js', 'Express', 'FastAPI', 'GraphQL', 'PostgreSQL'],
      variant: 'primary' as const,
    },
    {
      title: 'devOps',
      skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform'],
      variant: 'accent' as const,
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-muted/20">
      <div className="container max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-secondary">import</span>{' '}
          <span className="text-primary">{'{ '}</span>
          <span className="text-accent">skills</span>
          <span className="text-primary">{' }'}</span>{' '}
          <span className="text-secondary">from</span>{' '}
          <span className="text-accent">"./expertise"</span>
          <span className="text-muted-foreground">;</span>
        </h2>

        <p className="text-muted-foreground mb-12 text-lg">
          {'// '} Technologies I work with on a daily basis
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="p-6 terminal-border rounded-lg bg-card/50 hover:bg-card transition-colors duration-300"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-xl font-semibold mb-6">
                <span className="text-muted-foreground">skills.</span>
                <span className="text-foreground">{category.title}</span>
                <span className="text-primary">()</span>
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <GlowBadge
                    key={skill}
                    variant={category.variant}
                    className="opacity-0 animate-scale-in"
                    style={{ animationDelay: `${(categoryIndex * 5 + skillIndex) * 0.05}s` } as React.CSSProperties}
                  >
                    {skill}
                  </GlowBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
