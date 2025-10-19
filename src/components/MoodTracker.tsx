import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const moodOptions = [
  { value: 1, emoji: "😞", label: "Very Low" },
  { value: 2, emoji: "😕", label: "Low" },
  { value: 3, emoji: "😐", label: "Neutral" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😄", label: "Excellent" },
];

interface MoodTrackerProps {
  userId: string;
}

const MoodTracker = ({ userId }: MoodTrackerProps) => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!selectedMood) {
      toast({
        title: "Please select a mood",
        description: "Choose how you're feeling today",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const moodOption = moodOptions.find((m) => m.value === selectedMood);

      const { error } = await supabase.from("moods").insert({
        user_id: userId,
        mood_value: selectedMood,
        mood_emoji: moodOption?.emoji || "",
        notes: notes || null,
      });

      if (error) throw error;

      toast({
        title: "Mood logged!",
        description: "Your mood has been recorded successfully.",
      });

      setSelectedMood(null);
      setNotes("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-card shadow-soft border-primary/10">
      <CardHeader>
        <CardTitle className="text-2xl">How are you feeling today?</CardTitle>
        <CardDescription>Track your mood and add optional notes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mood Selection */}
        <div className="flex justify-between gap-2">
          {moodOptions.map((mood) => (
            <button
              key={mood.value}
              onClick={() => setSelectedMood(mood.value)}
              className={`flex-1 p-4 rounded-xl transition-all duration-300 ${
                selectedMood === mood.value
                  ? "bg-gradient-primary shadow-glow scale-105"
                  : "bg-muted hover:bg-muted/80 hover:scale-105"
              }`}
            >
              <div className="text-4xl mb-2">{mood.emoji}</div>
              <div
                className={`text-xs font-medium ${
                  selectedMood === mood.value ? "text-white" : "text-muted-foreground"
                }`}
              >
                {mood.label}
              </div>
            </button>
          ))}
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Notes (optional)</label>
          <Textarea
            placeholder="What's on your mind?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px] border-primary/20 focus:border-primary resize-none"
          />
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={loading || !selectedMood}
          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
        >
          {loading ? "Saving..." : "Log Mood"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default MoodTracker;