import { Heart, Brain, Sparkles, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import meditationHero from "@/assets/meditation-hero.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <img 
          src={meditationHero} 
          alt="Meditation and wellness" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              About MindMate
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Your trusted companion on the journey to mental wellness and emotional balance.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              We believe everyone deserves access to mental wellness support. MindMate combines 
              cutting-edge AI technology with proven psychological principles to provide 
              personalized, accessible mental health support.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-4">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">AI-Powered Insights</h3>
              <p className="text-muted-foreground">
                Our advanced AI analyzes your mood patterns and provides personalized 
                recommendations tailored to your unique mental wellness journey.
              </p>
            </div>

            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Holistic Approach</h3>
              <p className="text-muted-foreground">
                We combine mood tracking, journaling, meditation, and breathing exercises 
                for a comprehensive approach to mental wellness.
              </p>
            </div>

            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Evidence-Based</h3>
              <p className="text-muted-foreground">
                Our features are grounded in cognitive behavioral therapy (CBT), 
                mindfulness practices, and positive psychology research.
              </p>
            </div>

            <div className="p-6 bg-gradient-card rounded-2xl shadow-soft border border-primary/10">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Privacy First</h3>
              <p className="text-muted-foreground">
                Your mental health data is deeply personal. We use industry-leading 
                encryption and never share your information without permission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-gradient-calm py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-4">
              MindMate was born from a simple observation: traditional mental health support 
              isn't accessible to everyone who needs it. Long wait times, high costs, and 
              stigma create barriers to care.
            </p>
            <p className="text-lg text-muted-foreground">
              We set out to create a tool that makes mental wellness support available 
              anytime, anywhere. While we're not a replacement for professional therapy, 
              we're here to support your daily mental health journey with science-backed 
              tools and compassionate AI guidance.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
