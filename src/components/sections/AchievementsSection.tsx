import { useState, useEffect } from 'react';
import { Plus, Award, ExternalLink, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { FeedbackButton } from '@/components/shared/FeedbackButton';

interface Achievement {
  id: string;
  title: string;
  issuing_organization: string | null;
  year: number | null;
  cover_image: string | null;
  full_image: string | null;
  description: string | null;
  skills_gained: string[] | null;
  verification_url: string | null;
}

const sampleAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Blind Coding 2K23 Winner',
    issuing_organization: 'Blind Coding 2K23',
    year: 2023,
    cover_image: '/assets/achievements/achievements-cover-1.png',
    full_image: '/assets/achievements/achievements-cert-1.png',
    description: 'Secured first place in Blind Coding 2K23 by solving programming problems without viewing output, demonstrating strong logical thinking and problem-solving skills.',
    skills_gained: ['Problem Solving', 'C', 'C++', 'Logic Building'],
    verification_url: null,
  },
  {
    id: '2',
    title: 'C-Odex 2K23 Winner',
    issuing_organization: 'C-Odex 2K23',
    year: 2023,
    cover_image: '/assets/achievements/achievements-cover-2.png',
    full_image: '/assets/achievements/achievements-cert-2.png',
    description: 'Won the C-Odex 2K23 competition by showcasing strong command over C programming concepts, algorithms, and efficient coding practices.',
    skills_gained: ['C Programming', 'Algorithms', 'Competitive Coding'],
    verification_url: null,
  },
  {
    id: '3',
    title: 'Code Combat Winner',
    issuing_organization: 'Code Combat Event',
    year: 2023,
    cover_image: '/assets/achievements/achievements-cover-3.png',
    full_image: '/assets/achievements/achievements-cert-3.png',
    description: 'Achieved first position in a competitive coding event focused on speed, accuracy, and real-time problem-solving under pressure.',
    skills_gained: ['Competitive Programming', 'Data Structures', 'Logical Thinking'],
    verification_url: null,
  },
  {
    id: '4',
    title: 'AI Workshop Certification',
    issuing_organization: 'Microsoft',
    year: 2024,
    cover_image: '/assets/achievements/achievements-cover-4.png',
    full_image: '/assets/achievements/achievements-cert-4.png',
    description: 'Completed an AI workshop conducted by Microsoft, gaining foundational knowledge of artificial intelligence concepts and real-world applications.',
    skills_gained: ['Artificial Intelligence', 'Machine Learning Basics', 'AI Fundamentals'],
    verification_url: null,
  },
];

export function AchievementsSection() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching achievements:', error);
      setAchievements(sampleAchievements);
    } else if (data && data.length > 0) {
      setAchievements(data);
    } else {
      setAchievements(sampleAchievements);
    }
  };

  const openModal = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setIsModalOpen(true);
    setIsImageZoomed(false);
  };

  return (
    <section id="achievements" className="relative py-20 bg-card/50">
      <div className="section-container">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-title flex items-center gap-3">
              <Award className="w-8 h-8" />
              Achievements
            </h2>
            <p className="section-subtitle mb-0">Certifications and recognitions</p>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Button size="sm" className="btn-glow text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Achievement
              </Button>
            )}
            <FeedbackButton section="achievements" />
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              onClick={() => openModal(achievement)}
              className="glass-card card-hover cursor-pointer group opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden rounded-t-xl">
                <img
                  src={achievement.cover_image || 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&h=300&fit=crop'}
                  alt={achievement.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  {achievement.year && (
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary border border-primary/30">
                      {achievement.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-2">
                  {achievement.title}
                </h3>
                {achievement.issuing_organization && (
                  <p className="text-sm text-muted-foreground">
                    {achievement.issuing_organization}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto glass-card border-border">
            {selectedAchievement && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-foreground">
                    {selectedAchievement.title}
                  </DialogTitle>
                  {selectedAchievement.issuing_organization && (
                    <p className="text-secondary">{selectedAchievement.issuing_organization}</p>
                  )}
                </DialogHeader>

                {/* Certificate Image */}
                <div 
                  className={`relative rounded-lg overflow-hidden cursor-zoom-in transition-all duration-300 ${
                    isImageZoomed ? 'fixed inset-4 z-50 bg-background/95 flex items-center justify-center' : 'mt-4'
                  }`}
                  onClick={() => setIsImageZoomed(!isImageZoomed)}
                >
                  <img
                    src={selectedAchievement.full_image || selectedAchievement.cover_image || ''}
                    alt={selectedAchievement.title}
                    className={`transition-all duration-300 ${
                      isImageZoomed ? 'max-w-full max-h-full object-contain' : 'w-full h-64 object-cover'
                    }`}
                  />
                  {!isImageZoomed && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-8 h-8 text-primary" />
                    </div>
                  )}
                </div>

                {/* Description */}
                {selectedAchievement.description && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-2">Description</h4>
                    <p className="text-muted-foreground">{selectedAchievement.description}</p>
                  </div>
                )}

                {/* Skills Gained */}
                {selectedAchievement.skills_gained && selectedAchievement.skills_gained.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-primary mb-3">Skills Gained</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAchievement.skills_gained.map((skill) => (
                        <span key={skill} className="tech-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Verification Link */}
                {selectedAchievement.verification_url && (
                  <div className="mt-6 pt-4 border-t border-border">
                    <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10" asChild>
                      <a href={selectedAchievement.verification_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Verify Certificate
                      </a>
                    </Button>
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
