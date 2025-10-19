import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles, TrendingUp, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import journalScene from "@/assets/journal-scene.jpg";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/dashboard");
      }
    });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8 max-w-3xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center">
            <div className="p-6 bg-gradient-primary rounded-3xl shadow-glow">
              <Heart className="h-16 w-16 text-white" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Welcome to MindMate
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your AI-powered mental wellness companion. Track your moods, reflect on your thoughts, and receive personalized wellness suggestions.
          </p>

          {/* CTA Button */}
          <Button
            onClick={() => navigate("/auth")}
            size="lg"
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-lg px-8 py-6"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Get Started
          </Button>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-16 mb-16">
            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Mood Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Log your daily emotions and visualize trends over time
              </p>
            </div>

            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">AI Suggestions</h3>
              <p className="text-sm text-muted-foreground">
                Get personalized wellness tips based on your mood patterns
              </p>
            </div>

            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Daily Reflection</h3>
              <p className="text-sm text-muted-foreground">
                Journal your thoughts and track your mental wellness journey
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="mt-16">
            <img 
              src={journalScene} 
              alt="Wellness journaling" 
              className="rounded-3xl shadow-glow mx-auto max-w-3xl w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
