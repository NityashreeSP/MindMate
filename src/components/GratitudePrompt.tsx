import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, RefreshCw } from "lucide-react";

const gratitudePrompts = [
  "What made you smile today?",
  "Who are you grateful for and why?",
  "What's a small win you had today?",
  "What's something beautiful you noticed today?",
  "What comfort are you thankful for?",
  "What skill or ability are you grateful to have?",
  "What challenged you and helped you grow?",
  "What brought you peace today?",
  "Who showed you kindness recently?",
  "What's something you're looking forward to?",
  "What part of your daily routine brings you joy?",
  "What's a lesson you're thankful to have learned?",
];

const GratitudePrompt = () => {
  const [currentPrompt, setCurrentPrompt] = useState(
    gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)]
  );

  const getNewPrompt = () => {
    let newPrompt;
    do {
      newPrompt = gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)];
    } while (newPrompt === currentPrompt && gratitudePrompts.length > 1);
    setCurrentPrompt(newPrompt);
  };

  return (
    <Card className="bg-gradient-card shadow-soft border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-accent" />
          <CardTitle className="text-xl">Gratitude Moment</CardTitle>
        </div>
        <CardDescription>Take a moment to reflect</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-6 bg-muted/50 rounded-lg text-center">
          <p className="text-lg font-medium italic">"{currentPrompt}"</p>
        </div>
        <Button
          onClick={getNewPrompt}
          variant="outline"
          className="w-full border-primary/20 hover:bg-primary/5"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          New Prompt
        </Button>
      </CardContent>
    </Card>
  );
};

export default GratitudePrompt;