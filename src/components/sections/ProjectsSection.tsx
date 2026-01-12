import { useState, useEffect } from 'react';
import { Plus, ExternalLink, Github, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { FeedbackButton } from '@/components/shared/FeedbackButton';

interface Project {
  id: string;
  title: string;
  short_description: string | null;
  full_description: string | null;
  problem_statement: string | null;
  key_features: string[] | null;
  tech_stack: string[] | null;
  cover_image: string | null;
  banner_image: string | null;
  screenshots: string[] | null;
  github_url: string | null;
  live_demo_url: string | null;
  role_learnings: string | null;
}

// Sample projects for display when database is empty
const sampleProjects: Project[] = [
  {
    id: '1',
    title: 'EduTest Portal',
    short_description: 'An AI-powered assessment platform using custom educational data for intelligent question answering.',
    full_description: 'EduTest Portal is a full-stack AI-based platform designed to deliver intelligent question answering and assessment workflows using user-provided educational content. The system leverages embedding-based similarity search instead of relying on third-party AI APIs, ensuring better control, accuracy, and scalability. Role-based access enables administrators to manage content while users interact with AI-powered assessments.',
    problem_statement: 'Existing assessment platforms lack intelligent, context-aware answers and depend heavily on generic AI models or manual evaluation.',
    key_features: ['Custom AI-based question answering using embeddings', 'Similarity search for accurate content retrieval', 'Role-based access control for admin and users', 'Scalable AI-ready architecture'],
    tech_stack: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Supabase', 'Vector Embeddings'],
    cover_image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop',
    screenshots: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop', 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop'],
    github_url: 'https://github.com/Suraj-78725/mern-quiz',
    live_demo_url: 'https://mern-quiz-frontend.vercel.app/',
    role_learnings: 'Worked as a full-stack developer, implementing AI retrieval logic, frontend-backend integration, and role-based architecture while gaining hands-on experience with RAG concepts.',
  },
  {
    id: '2',
    title: 'Healthcare Dashboard',
    short_description: 'A responsive dashboard for visualizing healthcare and patient-related analytics.',
    full_description: 'The Healthcare Dashboard is a frontend-focused application built to present healthcare metrics through a clean and responsive interface. The project emphasizes modular React components, clear data visualization, and structured layout without relying on UI frameworks, ensuring full control over styling and responsiveness.',
    problem_statement: 'Healthcare data is often complex and difficult to interpret without intuitive dashboards and visual clarity.',
    key_features: ['Modular and reusable dashboard components', 'Responsive layout for multiple screen sizes', 'Clear visual structure for healthcare metrics', 'Custom styling without UI frameworks'],
    tech_stack: ['React', 'JavaScript', 'CSS', 'JSX'],
    cover_image: '/assets/projects/healthcare-dashboard-cover.png',
    banner_image: '/assets/projects/healthcare-dashboard-cover.png',
    screenshots: ['/assets/projects/healthcare-dashboard-cover.png'],
    github_url: 'https://github.com/Suraj-78725/healthcare-dashboard-responsive',
    live_demo_url: 'https://healthcare-dashboard-responsive.vercel.app/',
    role_learnings: 'Designed and implemented the complete frontend architecture, focusing on responsiveness, component structuring, and real-world dashboard UI patterns.',
  },
  {
    id: '3',
    title: 'Spring Boot Security Mini Project',
    short_description: 'A backend project demonstrating authentication and authorization using Spring Security.',
    full_description: 'This project focuses on implementing secure REST APIs using Spring Boot and Spring Security. It covers authentication, authorization, and role-based access control following a clean layered architecture, helping understand real-world backend security implementation.',
    problem_statement: 'Many backend systems lack proper security mechanisms, leading to unauthorized access and vulnerabilities.',
    key_features: ['Authentication and authorization with Spring Security', 'Role-based access control', 'Secure REST API endpoints', 'Layered backend architecture'],
    tech_stack: ['Java', 'Spring Boot', 'Spring Security', 'Lombok', 'REST APIs'],
    cover_image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop',
    screenshots: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop'],
    github_url: null,
    live_demo_url: null,
    role_learnings: 'Implemented backend security concepts from scratch and gained practical experience in Spring Security and secure API design.',
  },
  {
    id: '4',
    title: 'Lawsphere',
    short_description: 'An AI-powered legal research assistant for intelligent case analysis.',
    full_description: 'Lawsphere is an AI-driven legal research assistant designed to support legal professionals by providing structured case analysis and efficient information retrieval from legal documents. The system focuses on domain-specific AI workflows and scalable backend architecture.',
    problem_statement: 'Legal research requires reviewing large volumes of unstructured data, making it time-consuming and error-prone.',
    key_features: ['AI-assisted legal research and analysis', 'Structured legal information retrieval', 'Domain-specific AI prompt workflows', 'Scalable backend design'],
    tech_stack: ['JavaScript', 'AI Prompt Engineering', 'Backend APIs', 'Database Integration'],
    cover_image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1505664063603-28e48ca204eb?w=1200&h=600&fit=crop',
    screenshots: ['https://images.unsplash.com/photo-1605379399642-870262d3d051?w=600&h=400&fit=crop', 'https://images.unsplash.com/photo-1590608897129-79da98d159ab?w=600&h=400&fit=crop'],
    github_url: null,
    live_demo_url: null,
    role_learnings: 'Designed AI workflows and backend logic for legal research, learning how to build domain-focused AI assistants.',
  },
  {
    id: '5',
    title: 'College Notes & Resources Website',
    short_description: 'A centralized platform for DBATU students to access notes, question papers, and learning resources.',
    full_description: 'A student-focused academic resources website designed for DBATU University students. It provides year-wise organized notes, previous year question papers, free course resources, and a community-driven note submission feature. The platform is hosted on GitHub Pages and built as a lightweight static website for fast and easy access.',
    problem_statement: 'Students often struggle to find reliable, organized, and syllabus-specific study materials in one place, leading to wasted time and inconsistent preparation.',
    key_features: ['Year-wise organized notes for DBATU syllabus', 'Previous year question papers', 'Free learning resources and course links', 'User-contributed notes via submission form', 'Student reviews and testimonials', 'Fast and lightweight static website'],
    tech_stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    cover_image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1200&h=600&fit=crop',
    screenshots: ['https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop'],
    github_url: 'https://github.com/Suraj-78725/college-notes-website',
    live_demo_url: 'https://suraj-78725.github.io/college-notes-website/',
    role_learnings: 'Independently designed and developed the entire website, learned static site deployment using GitHub Pages, improved frontend skills, content organization, and built a community-driven academic resource platform.',
  },
];

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);
  const { isAdmin } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching projects:', error);
      setProjects(sampleProjects);
    } else if (data && data.length > 0) {
      setProjects(data);
    } else {
      setProjects(sampleProjects);
    }
  };

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentScreenshot(0);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const nextScreenshot = () => {
    if (selectedProject?.screenshots) {
      setCurrentScreenshot((prev) => 
        prev === (selectedProject.screenshots?.length || 1) - 1 ? 0 : prev + 1
      );
    }
  };

  const prevScreenshot = () => {
    if (selectedProject?.screenshots) {
      setCurrentScreenshot((prev) => 
        prev === 0 ? (selectedProject.screenshots?.length || 1) - 1 : prev - 1
      );
    }
  };

  return (
    <section id="projects" className="relative py-20">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-30" />
      
      <div className="section-container relative z-10">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle mb-0">Featured work and side projects</p>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Button size="sm" className="btn-glow text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            )}
            <FeedbackButton section="projects" />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => openModal(project)}
              className="glass-card card-hover cursor-pointer group opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden rounded-t-xl">
                <img
                  src={project.cover_image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop'}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                  {project.short_description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech_stack?.slice(0, 4).map((tech) => (
                    <span key={tech} className="tech-badge text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-card border-border">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-foreground">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>

                <Tabs defaultValue="overview" className="mt-4">
                  <TabsList className="grid w-full grid-cols-4 bg-muted/50">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="tech">Tech Stack</TabsTrigger>
                    <TabsTrigger value="gallery">Gallery</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-6 space-y-4">
                    {/* Banner Image */}
                    <div className="relative h-64 rounded-lg overflow-hidden">
                      <img
                        src={selectedProject.banner_image || selectedProject.cover_image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop'}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-2">Problem Statement</h4>
                      <p className="text-muted-foreground">{selectedProject.problem_statement}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-2">Description</h4>
                      <p className="text-muted-foreground">{selectedProject.full_description}</p>
                    </div>

                    {selectedProject.role_learnings && (
                      <div>
                        <h4 className="text-lg font-semibold text-primary mb-2">Role & Learnings</h4>
                        <p className="text-muted-foreground">{selectedProject.role_learnings}</p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="features" className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-4">Key Features</h4>
                    <ul className="space-y-3">
                      {selectedProject.key_features?.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>

                  <TabsContent value="tech" className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-4">Technologies Used</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tech_stack?.map((tech) => (
                        <span key={tech} className="tech-badge px-4 py-2">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="gallery" className="mt-6">
                    {selectedProject.screenshots && selectedProject.screenshots.length > 0 ? (
                      <div className="relative">
                        <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                          <img
                            src={selectedProject.screenshots[currentScreenshot]}
                            alt={`Screenshot ${currentScreenshot + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {selectedProject.screenshots.length > 1 && (
                          <div className="flex items-center justify-center gap-4 mt-4">
                            <Button variant="outline" size="icon" onClick={prevScreenshot}>
                              <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <span className="text-muted-foreground">
                              {currentScreenshot + 1} / {selectedProject.screenshots.length}
                            </span>
                            <Button variant="outline" size="icon" onClick={nextScreenshot}>
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        No screenshots available
                      </div>
                    )}
                  </TabsContent>
                </Tabs>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-6 pt-4 border-t border-border">
                  {selectedProject.live_demo_url ? (
                    <Button className="btn-glow text-primary-foreground flex-1" asChild>
                      <a href={selectedProject.live_demo_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live Demo
                      </a>
                    </Button>
                  ) : (
                    <Button
                      className="btn-glow text-primary-foreground flex-1"
                      onClick={() =>
                        toast({
                          title: 'Confidential Project',
                          description: 'Live demo link is not available for this confidential project.',
                        })
                      }
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live Demo
                    </Button>
                  )}

                  {selectedProject.github_url ? (
                    <Button variant="outline" className="flex-1 border-primary/30 text-primary hover:bg-primary/10" asChild>
                      <a href={selectedProject.github_url} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub Repo
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="flex-1 border-primary/30 text-primary"
                      onClick={() =>
                        toast({
                          title: 'Confidential Project',
                          description: 'Repository link is not available for this confidential project.',
                        })
                      }
                    >
                      <Github className="w-4 h-4 mr-2" />
                      GitHub Repo
                    </Button>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
