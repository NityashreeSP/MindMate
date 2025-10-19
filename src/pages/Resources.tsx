import { BookOpen, Video, Headphones, FileText, ExternalLink, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import wellnessAbstract from "@/assets/wellness-abstract.jpg";

const Resources = () => {
  const resources = [
    {
      category: "Meditation Guides",
      icon: Headphones,
      items: [
        {
          title: "Beginner's Guide to Meditation",
          description: "Learn the basics of mindfulness meditation in 10 minutes a day",
          type: "Article",
          link: "#"
        },
        {
          title: "Body Scan Meditation",
          description: "Progressive relaxation technique for stress relief",
          type: "Audio",
          link: "#"
        },
        {
          title: "Loving-Kindness Meditation",
          description: "Cultivate compassion for yourself and others",
          type: "Video",
          link: "#"
        },
      ]
    },
    {
      category: "Mental Health Education",
      icon: BookOpen,
      items: [
        {
          title: "Understanding Anxiety",
          description: "Comprehensive guide to anxiety disorders and management",
          type: "Article",
          link: "#"
        },
        {
          title: "Depression: Signs and Support",
          description: "Recognizing symptoms and finding help",
          type: "Article",
          link: "#"
        },
        {
          title: "Building Emotional Resilience",
          description: "Strategies for bouncing back from life's challenges",
          type: "Guide",
          link: "#"
        },
      ]
    },
    {
      category: "Breathing Techniques",
      icon: Video,
      items: [
        {
          title: "4-7-8 Breathing Method",
          description: "Natural tranquilizer for the nervous system",
          type: "Video",
          link: "#"
        },
        {
          title: "Box Breathing for Stress",
          description: "Military technique for staying calm under pressure",
          type: "Video",
          link: "#"
        },
        {
          title: "Diaphragmatic Breathing",
          description: "Deep breathing for anxiety relief",
          type: "Article",
          link: "#"
        },
      ]
    },
    {
      category: "Journaling Prompts",
      icon: FileText,
      items: [
        {
          title: "30 Days of Gratitude",
          description: "Daily prompts to cultivate appreciation",
          type: "PDF",
          link: "#"
        },
        {
          title: "Self-Discovery Questions",
          description: "Deep reflective prompts for personal growth",
          type: "Guide",
          link: "#"
        },
        {
          title: "Emotion Tracking Workbook",
          description: "Identify patterns in your emotional landscape",
          type: "PDF",
          link: "#"
        },
      ]
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Video":
        return <Video className="h-4 w-4" />;
      case "Audio":
        return <Headphones className="h-4 w-4" />;
      case "Article":
      case "Guide":
        return <BookOpen className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[300px] overflow-hidden">
        <img 
          src={wellnessAbstract} 
          alt="Wellness resources" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 to-background/90 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Wellness Resources
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Explore curated guides, exercises, and educational content to support your mental wellness journey.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="space-y-12">
          {resources.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <div key={index}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-gradient-primary rounded-lg">
                    <CategoryIcon className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold">{category.category}</h2>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <Card key={itemIndex} className="hover:shadow-glow transition-all group">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            {item.title}
                          </CardTitle>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-accent px-2 py-1 rounded-full">
                            {getTypeIcon(item.type)}
                            <span>{item.type}</span>
                          </div>
                        </div>
                        <CardDescription>{item.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full group-hover:bg-primary/10 group-hover:border-primary/50 transition-all">
                          <span>Access Resource</span>
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-calm py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of users who are taking control of their mental wellness with MindMate.
            </p>
            <Button 
              size="lg"
              className="bg-gradient-primary hover:shadow-glow transition-all text-lg px-8 py-6"
              onClick={() => window.location.href = "/auth"}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Get Started Free
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
