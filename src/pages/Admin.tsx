import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Award, 
  Briefcase, 
  Code, 
  MessageSquare,
  LogOut,
  Check,
  Trash2,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Feedback {
  id: string;
  name: string | null;
  email: string | null;
  message: string;
  section_type: string;
  is_read: boolean;
  created_at: string;
}

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [selectedSection, setSelectedSection] = useState('all');
  const [stats, setStats] = useState({
    projects: 0,
    achievements: 0,
    experience: 0,
    skills: 0,
    feedback: 0,
  });
  const { user, isAdmin, isLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      navigate('/auth');
    }
  }, [user, isAdmin, isLoading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchStats();
      fetchFeedbacks();
    }
  }, [isAdmin]);

  const fetchStats = async () => {
    const [projects, achievements, experience, skills, feedback] = await Promise.all([
      supabase.from('projects').select('id', { count: 'exact' }),
      supabase.from('achievements').select('id', { count: 'exact' }),
      supabase.from('experience').select('id', { count: 'exact' }),
      supabase.from('skills').select('id', { count: 'exact' }),
      supabase.from('feedback').select('id', { count: 'exact' }),
    ]);

    setStats({
      projects: projects.count || 0,
      achievements: achievements.count || 0,
      experience: experience.count || 0,
      skills: skills.count || 0,
      feedback: feedback.count || 0,
    });
  };

  const fetchFeedbacks = async () => {
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching feedbacks:', error);
    } else {
      setFeedbacks(data || []);
    }
  };

  const markAsRead = async (id: string) => {
    const { error } = await supabase
      .from('feedback')
      .update({ is_read: true })
      .eq('id', id);

    if (error) {
      toast({ title: 'Error', description: 'Failed to mark as read.', variant: 'destructive' });
    } else {
      setFeedbacks(feedbacks.map(f => f.id === id ? { ...f, is_read: true } : f));
      toast({ title: 'Marked as read' });
    }
  };

  const deleteFeedback = async (id: string) => {
    const { error } = await supabase
      .from('feedback')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: 'Error', description: 'Failed to delete feedback.', variant: 'destructive' });
    } else {
      setFeedbacks(feedbacks.filter(f => f.id !== id));
      toast({ title: 'Feedback deleted' });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const filteredFeedbacks = selectedSection === 'all' 
    ? feedbacks 
    : feedbacks.filter(f => f.section_type === selectedSection);

  const sections = ['all', ...Array.from(new Set(feedbacks.map(f => f.section_type)))];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-primary">Loading...</div>
      </div>
    );
  }

  const statCards = [
    { label: 'Projects', value: stats.projects, icon: FolderKanban, color: 'text-primary' },
    { label: 'Achievements', value: stats.achievements, icon: Award, color: 'text-secondary' },
    { label: 'Experience', value: stats.experience, icon: Briefcase, color: 'text-primary' },
    { label: 'Skills', value: stats.skills, icon: Code, color: 'text-secondary' },
    { label: 'Feedback', value: stats.feedback, icon: MessageSquare, color: 'text-primary' },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-card border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold gradient-text">Admin Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{user?.email}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="text-muted-foreground hover:text-foreground"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {statCards.map((stat) => (
                <div key={stat.label} className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <p className="text-muted-foreground">
                To add or edit content, go to the main portfolio page. When logged in as admin, 
                you'll see "Add" buttons in each section. Click them to add new items.
              </p>
              <Button
                className="mt-4 btn-glow text-primary-foreground"
                onClick={() => navigate('/')}
              >
                Go to Portfolio
              </Button>
            </div>
          </div>
        )}

        {/* Feedback Tab */}
        {activeTab === 'feedback' && (
          <div className="space-y-6">
            {/* Section Filter */}
            <div className="flex flex-wrap gap-2">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => setSelectedSection(section)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    selectedSection === section
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Feedback List */}
            <div className="space-y-4">
              {filteredFeedbacks.length === 0 ? (
                <div className="glass-card p-8 text-center text-muted-foreground">
                  No feedback yet
                </div>
              ) : (
                filteredFeedbacks.map((feedback) => (
                  <div
                    key={feedback.id}
                    className={`glass-card p-6 ${!feedback.is_read ? 'border-l-4 border-l-primary' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-medium text-foreground">
                            {feedback.name || 'Anonymous'}
                          </span>
                          <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary capitalize">
                            {feedback.section_type}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(feedback.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        {feedback.email && (
                          <p className="text-sm text-muted-foreground mb-2">{feedback.email}</p>
                        )}
                        <p className="text-foreground">{feedback.message}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        {!feedback.is_read && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => markAsRead(feedback.id)}
                            className="text-primary border-primary/30 hover:bg-primary/10"
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteFeedback(feedback.id)}
                          className="text-destructive border-destructive/30 hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
