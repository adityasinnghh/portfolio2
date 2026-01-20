import { ExternalLink, Github, Folder } from 'lucide-react';
import GlowBadge from '../GlowBadge';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

const ProjectsSection = () => {
  const projects: Project[] = [
    {
      title: 'Python Student Management System',
      description:
        'A console-based Python application to manage student records. Features include add, update, search, and delete operations using file handling and OOP concepts.',
      tech: ['Python', 'File Handling', 'OOP'],
      github: 'https://github.com/piyush-tech1/python-student-management',
    },
    {
      title: 'Python Number Guessing Game',
      description:
        'An interactive Python game where users guess a randomly generated number. Demonstrates loops, conditionals, and usage of the random module.',
      tech: ['Python', 'Loops', 'Conditionals'],
      github: 'https://github.com/piyush-tech1/python-number-guessing-game',
    },
    {
      title: 'Java Banking System',
      description:
        'A Core Java console application simulating basic banking operations like account creation, deposit, withdrawal, and balance inquiry using OOP principles.',
      tech: ['Java', 'OOP', 'Collections'],
      github: 'https://github.com/piyush-tech1/java-banking-system',
    },
    {
      title: 'Java Library Management System',
      description:
        'A menu-driven Java application for managing books, members, and issue/return records using ArrayList and object-oriented programming.',
      tech: ['Java', 'OOP', 'ArrayList'],
      github: 'https://github.com/piyush-tech1/java-library-management',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="container max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-secondary">async function</span>{' '}
          <span className="text-accent">getProjects</span>
          <span className="text-muted-foreground">()</span>{' '}
          <span className="text-primary">{'{'}</span>
        </h2>

        <p className="text-muted-foreground mb-12 text-lg pl-4">
          <span className="text-secondary">return</span> projects.filter(p {'=>'}{' '}
          p.isAwesome);
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group p-6 terminal-border rounded-lg bg-card/30 hover:bg-card/60 transition-all duration-300 hover:translate-y-[-4px]"
            >
              <div className="flex items-start justify-between mb-4">
                <Folder className="w-10 h-10 text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-secondary transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-glow transition-all">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 text-terminal-dim border border-primary/20 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="text-3xl md:text-4xl font-bold text-primary">{'}'}</div>
      </div>
    </section>
  );
};

export default ProjectsSection;
