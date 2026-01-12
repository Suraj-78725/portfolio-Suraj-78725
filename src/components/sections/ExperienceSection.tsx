import { useState, useEffect } from 'react';
import { Plus, Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { FeedbackButton } from '@/components/shared/FeedbackButton';

interface Experience {
  id: string;
  company_name: string;
  company_logo: string | null;
  role: string;
  duration: string | null;
  short_summary: string | null;
  company_overview: string | null;
  responsibilities: string[] | null;
  technologies: string[] | null;
  key_contributions: string[] | null;
  achievements: string[] | null;
}

const sampleExperience: Experience[] = [
  {
    id: '1',
    company_name: 'Antixtechub',
    company_logo: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=100&h=100&fit=crop',
    role: 'Software Developer',
    duration: 'Jan 2025 - Present',
    short_summary: 'Working on real-world web applications with a focus on frontend development, backend integration, and AI-powered features, including development of an AI-based legal research assistant.',
    company_overview: 'Antixtechub is a technology-driven company focused on delivering software solutions and digital products, working on client-based and product-oriented applications with modern web and AI technologies.',
    responsibilities: [
      'Developing and maintaining frontend components using React and JavaScript',
      'Integrating frontend applications with backend APIs and databases',
      'Building responsive and user-friendly UI using HTML and CSS',
      'Designing and implementing AI-powered features for the Lawsphere legal assistant',
      'Working on prompt engineering and AI workflow design for legal research use cases',
      'Collaborating with team members on feature development, bug fixing, and enhancements',
      'Using Git and GitHub for version control and team collaboration'
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'PostgreSQL', 'AI Prompt Engineering', 'Vector Embeddings', 'Similarity Search', 'Git', 'GitHub'],
    key_contributions: [
      'Contributed to production-level web application features at Antixtechub',
      'Developed AI-driven legal research functionality for the Lawsphere project',
      'Implemented structured prompts to improve AI response accuracy in legal queries',
      'Worked on backend integration for AI-powered data retrieval',
      'Improved UI responsiveness and overall user experience across applications'
    ],
    achievements: [
      'Successfully contributing to live client and internal projects',
      'Built and integrated AI-powered features in a real-world application',
      'Strengthened full-stack and AI application development skills',
      'Gained hands-on experience in team-based software development'
    ],
  },
  {
    id: '2',
    company_name: 'DX RAD Pvt. Ltd.',
    company_logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop',
    role: 'Web Development Intern',
    duration: 'Feb 2024 - Nov 2024',
    short_summary: 'Worked on developing and maintaining educational web applications, focusing on frontend development, UI/UX design, and backend integration.',
    company_overview: 'DX RAD Pvt. Ltd. is a technology-driven company focused on building scalable web applications and digital solutions, including educational platforms and rapid application development tools.',
    responsibilities: [
      'Developed and maintained the Kite Edu Lab educational web application',
      'Designed responsive UI using HTML, CSS, Bootstrap Studio, and Figma',
      'Implemented multi-level course structures and user flows',
      'Integrated backend features using PHP and MySQL',
      'Collaborated with team members to improve frontend architecture using React and RAD tools'
    ],
    technologies: ['HTML', 'CSS', 'Bootstrap Studio', 'PHP', 'MySQL', 'React', 'Figma'],
    key_contributions: [
      'Contributed to the development of a live educational platform offering multiple technical courses',
      'Improved usability and layout consistency across course pages',
      'Assisted in building a scalable frontend framework to speed up application development',
      'Supported backend integration for course management and user interactions'
    ],
    achievements: [
      'Successfully delivered key features for the Kite Edu Lab platform',
      'Gained hands-on experience with real-world web application development',
      'Strengthened frontend development and UI/UX collaboration skills'
    ],
  },
];

export function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    const { data, error } = await supabase
      .from('experience')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching experiences:', error);
      setExperiences(sampleExperience);
    } else if (data && data.length > 0) {
      setExperiences(data);
    } else {
      setExperiences(sampleExperience);
    }
  };

  const openModal = (experience: Experience) => {
    setSelectedExperience(experience);
    setIsModalOpen(true);
  };

  return (
    <section id="experience" className="relative py-20">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-20" />
      
      <div className="section-container relative z-10">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-title flex items-center gap-3">
              <Briefcase className="w-8 h-8" />
              Work Experience
            </h2>
            <p className="section-subtitle mb-0">Professional journey and roles</p>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Button size="sm" className="btn-glow text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Experience
              </Button>
            )}
            <FeedbackButton section="experience" />
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary/20 transform md:-translate-x-1/2" />

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className={`relative flex items-center opacity-0 animate-fade-in-up ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background transform md:-translate-x-1/2 z-10 animate-pulse-glow" />

                {/* Card */}
                <div
                  className={`ml-8 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <div
                    onClick={() => openModal(experience)}
                    className="glass-card card-hover p-6 cursor-pointer group"
                  >
                    <div className="flex items-start gap-4">
                      {/* Company Logo */}
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={experience.company_logo || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop'}
                          alt={experience.company_name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {experience.role}
                        </h3>
                        <p className="text-secondary font-medium">{experience.company_name}</p>
                        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {experience.duration}
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                          {experience.short_summary}
                        </p>
                      </div>

                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto glass-card border-border">
            {selectedExperience && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                      <img
                        src={selectedExperience.company_logo || ''}
                        alt={selectedExperience.company_name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <DialogTitle className="text-2xl font-bold text-foreground">
                        {selectedExperience.role}
                      </DialogTitle>
                      <p className="text-secondary font-medium">{selectedExperience.company_name}</p>
                      <p className="text-sm text-muted-foreground">{selectedExperience.duration}</p>
                    </div>
                  </div>
                </DialogHeader>

                {/* Company Overview */}
                {selectedExperience.company_overview && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-2">Company Overview</h4>
                    <p className="text-muted-foreground">{selectedExperience.company_overview}</p>
                  </div>
                )}

                {/* Responsibilities */}
                {selectedExperience.responsibilities && selectedExperience.responsibilities.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-3">Responsibilities</h4>
                    <ul className="space-y-2">
                      {selectedExperience.responsibilities.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                {selectedExperience.technologies && selectedExperience.technologies.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExperience.technologies.map((tech) => (
                        <span key={tech} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Contributions */}
                {selectedExperience.key_contributions && selectedExperience.key_contributions.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-3">Key Contributions</h4>
                    <ul className="space-y-2">
                      {selectedExperience.key_contributions.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Achievements */}
                {selectedExperience.achievements && selectedExperience.achievements.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-3">Achievements</h4>
                    <ul className="space-y-2">
                      {selectedExperience.achievements.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-lg">🏆</span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
