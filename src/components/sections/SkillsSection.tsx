import { useState, useEffect } from 'react';
import { Plus, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { FeedbackButton } from '@/components/shared/FeedbackButton';

interface Skill {
  id: string;
  name: string;
  category: string;
  icon: string | null;
  description: string | null;
  proficiency_level: number | null;
  years_experience: number | null;
  related_projects: string[] | null;
}

const categories = ['Frontend', 'Backend', 'Database', 'Tools', 'AI / Cloud'];

const sampleSkills: Skill[] = [
  // Frontend
  { id: '1', name: 'React.js', category: 'Frontend', icon: '⚛️', description: 'Used React to build component-based user interfaces with reusable components and clean state management.', proficiency_level: 75, years_experience: 1.5, related_projects: ['EduTest Portal', 'Healthcare Dashboard', 'Personal Portfolio'] },
  { id: '2', name: 'HTML', category: 'Frontend', icon: '🧱', description: 'Strong understanding of semantic HTML used to structure responsive and accessible web pages.', proficiency_level: 85, years_experience: 3, related_projects: ['Healthcare Dashboard', 'College Notes Website', 'Kite Edu Lab'] },
  { id: '3', name: 'CSS', category: 'Frontend', icon: '🎨', description: 'Experienced in styling responsive layouts using CSS, Tailwind CSS, and Bootstrap Studio.', proficiency_level: 80, years_experience: 3, related_projects: ['Healthcare Dashboard', 'Kite Edu Lab', 'Personal Portfolio'] },
  { id: '4', name: 'JavaScript', category: 'Frontend', icon: '🟨', description: 'Used JavaScript to implement dynamic UI behavior, form handling, and API integration.', proficiency_level: 75, years_experience: 2, related_projects: ['EduTest Portal', 'Online Compiler', 'College Notes Website'] },
  // Backend
  { id: '5', name: 'Node.js', category: 'Backend', icon: '🟢', description: 'Used Node.js to build backend APIs and handle server-side logic for full-stack applications.', proficiency_level: 65, years_experience: 1, related_projects: ['EduTest Portal', 'Online Compiler'] },
  { id: '6', name: 'PHP', category: 'Backend', icon: '🐘', description: 'Implemented backend logic and database connectivity for educational web applications.', proficiency_level: 70, years_experience: 1.5, related_projects: ['Kite Edu Lab'] },
  { id: '7', name: 'Java', category: 'Backend', icon: '☕', description: 'Used Java for backend development and security-focused applications using Spring Boot.', proficiency_level: 65, years_experience: 2, related_projects: ['Spring Boot Security Mini Project'] },
  { id: '8', name: 'Python', category: 'Backend', icon: '🐍', description: 'Used Python for AI logic, data processing, and embedding-based similarity search.', proficiency_level: 70, years_experience: 1.5, related_projects: ['EduTest Portal'] },
  // Database
  { id: '9', name: 'MySQL', category: 'Database', icon: '🗃️', description: 'Used MySQL to design and manage relational databases for web applications.', proficiency_level: 75, years_experience: 2, related_projects: ['Kite Edu Lab'] },
  { id: '10', name: 'PostgreSQL', category: 'Database', icon: '🐘', description: 'Used PostgreSQL for structured data storage in scalable full-stack and AI-based applications.', proficiency_level: 65, years_experience: 1, related_projects: ['EduTest Portal'] },
  { id: '11', name: 'MongoDB', category: 'Database', icon: '🍃', description: 'Used MongoDB for handling unstructured data in MERN-based applications.', proficiency_level: 60, years_experience: 1, related_projects: ['Edu Test Hub'] },
  // Tools
  { id: '12', name: 'GitHub', category: 'Tools', icon: '🐙', description: 'Used GitHub for version control, collaboration, and project management.', proficiency_level: 80, years_experience: 3, related_projects: ['All Projects'] },
  { id: '13', name: 'Postman', category: 'Tools', icon: '📬', description: 'Used Postman to test REST APIs and validate backend responses.', proficiency_level: 70, years_experience: 1.5, related_projects: ['EduTest Portal', 'Spring Boot Security Mini Project'] },
  { id: '14', name: 'Figma', category: 'Tools', icon: '🎯', description: 'Used Figma to design UI layouts and collaborate on frontend design workflows.', proficiency_level: 70, years_experience: 1.5, related_projects: ['Kite Edu Lab', 'Personal Portfolio'] },
  // AI / Cloud
  { id: '15', name: 'Applied Artificial Intelligence', category: 'AI / Cloud', icon: '🧠', description: 'Strong experience in applying AI concepts to real-world applications, focusing on problem-solving, backend integration, and production-ready AI systems rather than pure research.', proficiency_level: 80, years_experience: 1.5, related_projects: ['EduTest Portal', 'AI-powered Portfolio Assistant'] },
  { id: '16', name: 'Retrieval-Augmented Generation (RAG)', category: 'AI / Cloud', icon: '📚', description: 'Hands-on experience designing and implementing RAG pipelines including document ingestion, embeddings generation, vector storage, similarity search, and contextual LLM responses.', proficiency_level: 78, years_experience: 1.2, related_projects: ['EduTest Portal', 'Custom Knowledge-based AI Assistant'] },
  { id: '17', name: 'Embeddings & Semantic Search', category: 'AI / Cloud', icon: '🔢', description: 'Practical knowledge of text embeddings, vector representations, cosine similarity, and semantic search using modern embedding models for intelligent information retrieval.', proficiency_level: 75, years_experience: 1.2, related_projects: ['Supabase Vector Search', 'AI Document Search System'] },
  { id: '18', name: 'Vector Databases & Similarity Search', category: 'AI / Cloud', icon: '🗂️', description: 'Experience working with vector databases such as Supabase (pgvector) to store embeddings and perform efficient similarity searches for AI-driven applications.', proficiency_level: 72, years_experience: 1.0, related_projects: ['Supabase pgvector Integration', 'RAG-based Q&A System'] },
  { id: '19', name: 'Machine Learning (Practical)', category: 'AI / Cloud', icon: '🤖', description: 'Understanding of core machine learning concepts with a focus on applying pre-trained models, feature usage, and inference rather than training complex models from scratch.', proficiency_level: 70, years_experience: 1.5, related_projects: ['ML-based Evaluation Module', 'AI Answer Assessment System'] },
  { id: '20', name: 'Prompt Engineering', category: 'AI / Cloud', icon: '✍️', description: 'Skilled in designing system prompts, role-based prompts, and task-specific instructions to control and optimise LLM responses for different AI use cases.', proficiency_level: 82, years_experience: 1.3, related_projects: ['Domain-Specific AI Assistant', 'Interview Q&A AI Bot'] },
  { id: '21', name: 'Backend AI Integration', category: 'AI / Cloud', icon: '🔌', description: 'Strong ability to integrate AI models and services with backend systems using APIs, Python, databases, and authentication, enabling end-to-end AI-powered applications.', proficiency_level: 85, years_experience: 1.5, related_projects: ['EduTest Portal', 'AI-enabled Backend Services'] },
  { id: '22', name: 'AI System Design & Architecture', category: 'AI / Cloud', icon: '🏗️', description: 'Good understanding of AI system architecture including data flow, role-based access, security considerations, and scalable AI feature design.', proficiency_level: 75, years_experience: 1.2, related_projects: ['EduTest Portal Architecture', 'Role-based AI Assistant System'] },
];

export function SkillsSection() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching skills:', error);
      setSkills(sampleSkills);
    } else if (data && data.length > 0) {
      setSkills(data);
    } else {
      setSkills(sampleSkills);
    }
  };

  const filteredSkills = skills.filter(skill => skill.category === activeCategory);

  const openModal = (skill: Skill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  return (
    <section id="skills" className="relative py-20 bg-card/50">
      <div className="section-container">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-title flex items-center gap-3">
              <Code className="w-8 h-8" />
              Skills
            </h2>
            <p className="section-subtitle mb-0">Technical expertise and proficiencies</p>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Button size="sm" className="btn-glow text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Skill
              </Button>
            )}
            <FeedbackButton section="skills" />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`skill-tab ${activeCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.id}
              onClick={() => openModal(skill)}
              className="glass-card card-hover p-4 cursor-pointer text-center group opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
            >
              <div className="text-3xl mb-2">{skill.icon || '💻'}</div>
              <h3 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {skill.name}
              </h3>
              <div className="mt-2 proficiency-bar">
                <div
                  className="proficiency-fill"
                  style={{ width: `${skill.proficiency_level || 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Skill Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-md glass-card border-border">
            {selectedSkill && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{selectedSkill.icon || '💻'}</span>
                    <div>
                      <DialogTitle className="text-2xl font-bold text-foreground">
                        {selectedSkill.name}
                      </DialogTitle>
                      <p className="text-sm text-muted-foreground">{selectedSkill.category}</p>
                    </div>
                  </div>
                </DialogHeader>

                {/* Description */}
                {selectedSkill.description && (
                  <div className="mt-4">
                    <p className="text-muted-foreground">{selectedSkill.description}</p>
                  </div>
                )}

                {/* Proficiency */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">Proficiency Level</span>
                    <span className="text-sm text-primary">{selectedSkill.proficiency_level}%</span>
                  </div>
                  <div className="proficiency-bar h-3">
                    <div
                      className="proficiency-fill"
                      style={{ width: `${selectedSkill.proficiency_level || 0}%` }}
                    />
                  </div>
                </div>

                {/* Years of Experience */}
                {selectedSkill.years_experience && (
                  <div className="mt-4">
                    <span className="text-sm font-medium text-foreground">Years of Experience: </span>
                    <span className="text-primary">{selectedSkill.years_experience} years</span>
                  </div>
                )}

                {/* Related Projects */}
                {selectedSkill.related_projects && selectedSkill.related_projects.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Used In Projects</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSkill.related_projects.map((project) => (
                        <span key={project} className="tech-badge">
                          {project}
                        </span>
                      ))}
                    </div>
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
