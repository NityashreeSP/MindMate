import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Sparkles } from "lucide-react";
import MoodTracker from "@/components/MoodTracker";
import MoodChart from "@/components/MoodChart";
import ReflectionJournal from "@/components/ReflectionJournal";
import AISuggestions from "@/components/AISuggestions";
import BreathingExercise from "@/components/BreathingExercise";
import MoodStreak from "@/components/MoodStreak";
import WeeklySummary from "@/components/WeeklySummary";
import GratitudePrompt from "@/components/GratitudePrompt";

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session) {
        navigate("/auth");
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged out",
      description: "Take care and see you soon!",
    });
    navigate("/auth");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-calm flex items-center justify-center">
        <div className="text-center space-y-4">
          <Sparkles className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-muted-foreground">Loading your wellness space...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-calm">
      {/* Header */}
      <header className="bg-gradient-card border-b border-primary/10 shadow-soft">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                MindMate
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Welcome back, {user.email?.split("@")[0]}
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-primary/20 hover:bg-primary/5"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Top Stats Row */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
          <MoodStreak userId={user.id} />
          <WeeklySummary userId={user.id} />
          <GratitudePrompt />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Mood Tracker */}
          <div className="lg:col-span-2">
            <MoodTracker userId={user.id} />
          </div>

          {/* Breathing Exercise */}
          <div>
            <BreathingExercise />
          </div>

          {/* Mood Chart */}
          <div className="lg:col-span-2">
            <MoodChart userId={user.id} />
          </div>

          {/* AI Suggestions */}
          <div>
            <AISuggestions userId={user.id} />
          </div>

          {/* Reflection Journal */}
          <div className="lg:col-span-3">
            <ReflectionJournal userId={user.id} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;