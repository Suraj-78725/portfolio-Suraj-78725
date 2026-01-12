import { ArrowDown, FileText, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-glow-pulse animation-delay-500" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px), 
                           linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 section-container text-center">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <div className="opacity-0 animate-fade-in">
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
              Welcome to my portfolio
            </span>
          </div>

          {/* Name */}
          <h1 className="opacity-0 animate-fade-in animation-delay-100">
            <span className="block text-4xl md:text-6xl lg:text-7xl font-bold mb-2 text-foreground">
              Hi, I'm
            </span>
            <span className="block text-5xl md:text-7xl lg:text-8xl font-bold gradient-text glow-text">
              Suraj Bansode
            </span>
          </h1>

          {/* Role */}
          <h2 className="mt-6 text-2xl md:text-3xl font-semibold text-secondary opacity-0 animate-fade-in animation-delay-200">
            Full Stack Developer
          </h2>

          {/* Description */}
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in animation-delay-300">
            Building innovative web solutions with modern technologies.
            Passionate about creating elegant, performant, and user-friendly applications.
          </p>

          {/* Tech stack preview */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 opacity-0 animate-fade-in animation-delay-400">
            {['React', 'Node.js', 'PostgreSQL', 'TypeScript'].map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in animation-delay-500">
            <Button
              size="lg"
              className="btn-glow text-primary-foreground font-semibold px-8"
              onClick={scrollToProjects}
            >
              <FileText className="w-5 h-5 mr-2" />
              View Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/30 text-primary hover:bg-primary/10 px-8"
              onClick={scrollToContact}
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Me
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToProjects}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 text-primary/60 hover:text-primary transition-colors animate-float"
        >
          <ArrowDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
