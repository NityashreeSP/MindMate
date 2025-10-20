import { 
  BookOpen, 
  Video, 
  Headphones, 
  FileText, 
  ExternalLink, 
  Sparkles, 
  Play, 
  Download, 
  ChevronRight 
} from "lucide-react";

import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import wellnessAbstract from "@/assets/wellness-abstract.jpg";

const Resources = () => {
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const { toast } = useToast();

  const resources = [
    {
      category: "Meditation Guides",
      icon: Headphones,
      items: [
        {
          title: "Beginner's Guide to Meditation",
          description: "Learn the basics of mindfulness meditation in 10 minutes a day",
          type: "Article",
          duration: "10 min read",
          content:
            "Start your meditation practice with these simple steps:\n\n1. Find a quiet space\n2. Sit comfortably with your back straight\n3. Close your eyes and focus on your breath\n4. When your mind wanders, gently bring attention back to breathing\n5. Start with 5 minutes daily and gradually increase\n\nBenefits: Reduces stress, improves focus, enhances emotional well-being.",
        },
        {
          title: "Body Scan Meditation",
          description: "Progressive relaxation technique for stress relief",
          type: "Audio",
          duration: "15 min",
          link: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
          content:
            "Body scan meditation helps release physical tension:\n\n1. Lie down in a comfortable position\n2. Starting from your toes, slowly bring awareness to each body part\n3. Notice any sensations without judgment\n4. Breathe into areas of tension\n5. Move gradually up through legs, torso, arms, neck, and head\n\nPractice this for 15-20 minutes before sleep for deep relaxation.",
        },
        {
          title: "Loving-Kindness Meditation",
          description: "Cultivate compassion for yourself and others",
          type: "Video",
          duration: "12 min",
          link: "https://youtu.be/ZToicYcHIOU?si=IUFet2DcZPQM7CmT",
          content:
            "Develop compassion through loving-kindness meditation:\n\n1. Sit comfortably and close your eyes\n2. Begin with yourself: 'May I be happy, may I be healthy, may I be safe'\n3. Extend to loved ones, then acquaintances\n4. Finally include all beings\n\nThis practice reduces negative emotions and increases empathy and connection.",
        },
      ],
    },
    {
      category: "Breathing Techniques",
      icon: Video,
      items: [
        {
          title: "4-7-8 Breathing Method",
          description: "Natural tranquilizer for the nervous system",
          type: "Video",
          duration: "5 min",
          link: "https://www.youtube.com/embed/gz4G31LGyog",
          content:
            "Dr. Andrew Weil's relaxation technique:\n\n1. Exhale completely through your mouth\n2. Inhale through nose for 4 counts\n3. Hold breath for 7 counts\n4. Exhale through mouth for 8 counts\n5. Repeat cycle 4 times\n\nUse this technique before sleep or during stress.",
        },
        {
          title: "Box Breathing for Stress",
          description: "Military technique for staying calm under pressure",
          type: "Video",
          duration: "8 min",
          link: "https://www.youtube.com/embed/FJJazKtH_9I",
          content:
            "Used by Navy SEALs to maintain calm:\n\n1. Breathe in for 4 counts\n2. Hold for 4 counts\n3. Breathe out for 4 counts\n4. Hold empty for 4 counts\n\nRepeat 5-10 minutes daily to reduce stress.",
        },
        {
          title: "Diaphragmatic Breathing",
          description: "Deep breathing for anxiety relief",
          type: "Article",
          duration: "6 min read",
          content:
            "Belly breathing activates relaxation response:\n\n1. Place one hand on chest, one on belly\n2. Breathe in deeply through nose\n3. Feel belly rise (not chest)\n4. Exhale slowly through mouth\n\nPractice daily to lower stress and improve calm.",
        },
      ],
    },
    {
      category: "Journaling Prompts",
      icon: FileText,
      items: [
        {
          title: "30 Days of Gratitude",
          description: "Daily prompts to cultivate appreciation",
          type: "PDF",
          duration: "30 days",
          link: "Mind-mate/public/30_Days_of_Gratitude.pdf",
          content:
            "Transform your mindset with daily gratitude practice.\n\nBenefits: improves mental health, strengthens relationships, enhances sleep quality, and increases resilience.",
        },
        {
          title: "Self-Discovery Questions",
          description: "Deep reflective prompts for personal growth",
          type: "Guide",
          duration: "Ongoing",
          content:
            "Explore your inner self with questions like:\n\n- What are your core values?\n- What fears hold you back?\n- What does success mean to you?",
        },
      ],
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

  const getActionIcon = (type: string) => {
    switch (type) {
      case "Video":
      case "Audio":
        return <Play className="h-4 w-4" />;
      case "PDF":
        return <Download className="h-4 w-4" />;
      default:
        return <ChevronRight className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[300px] overflow-hidden">
        <img src={wellnessAbstract} alt="Wellness resources" className="w-full h-full object-cover" />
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
                    <Dialog key={itemIndex}>
                      <DialogTrigger asChild>
                        <Card className="hover:shadow-glow transition-all group cursor-pointer">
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
                            <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                              <span>{item.duration}</span>
                            </div>
                            <Button variant="outline" className="w-full group-hover:bg-primary/10 group-hover:border-primary/50 transition-all">
                              <span>Access Resource</span>
                              {getActionIcon(item.type)}
                            </Button>
                          </CardContent>
                        </Card>
                      </DialogTrigger>

                      {/* Dialog Content */}
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground bg-accent px-2 py-1 rounded-full">
                              {getTypeIcon(item.type)}
                              <span>{item.type}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{item.duration}</span>
                          </div>
                          <DialogTitle className="text-2xl">{item.title}</DialogTitle>
                          <DialogDescription className="text-base">{item.description}</DialogDescription>
                        </DialogHeader>

                        <div className="mt-4">
                          <div className="prose prose-sm max-w-none dark:prose-invert">
                            {item.content.split("\n").map((paragraph, i) => (
                              <p key={i} className="mb-3 text-foreground/90 leading-relaxed">
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {/* Media Section */}
                          <div className="mt-6 flex flex-col gap-4">
                            {item.type === "Video" && item.link && (
                              <div className="aspect-video rounded-lg overflow-hidden shadow-md">
                                <iframe
                                  src={item.link}
                                  title={item.title}
                                  frameBorder="0"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                  className="w-full h-full"
                                ></iframe>
                              </div>
                            )}

                            {item.type === "Audio" && item.link && (
                              <audio controls className="w-full rounded-lg">
                                <source src={item.link} type="audio/mpeg" />
                                Your browser does not support the audio element.
                              </audio>
                            )}

                            <div className="flex flex-wrap gap-3">
                              {item.type === "PDF" && item.link && (
                                <Button
                                  className="flex-1"
                                  onClick={() => window.open(item.link, "_blank")}
                                >
                                  <Download className="mr-2 h-4 w-4" />
                                  Download PDF
                                </Button>
                              )}

                              {(item.type === "Video" || item.type === "Audio") && item.link && (
                                <Button
                                  variant="outline"
                                  className="flex-1"
                                  onClick={() => window.open(item.link, "_blank")}
                                >
                                  <ExternalLink className="mr-2 h-4 w-4" />
                                  Open in New Tab
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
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
              onClick={() => (window.location.href = "/auth")}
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
