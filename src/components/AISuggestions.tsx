import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Loader2 } from "lucide-react";

interface AISuggestionsProps {
  userId: string;
}

interface Suggestion {
  id: string;
  content: string;
  suggestion_type: string;
  created_at: string;
}

const AISuggestions = ({ userId }: AISuggestionsProps) => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchSuggestions();
  }, [userId]);

  const fetchSuggestions = async () => {
    try {
      const { data, error } = await supabase
        .from("ai_suggestions")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      setSuggestions(data || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  const generateSuggestions = async () => {
    setLoading(true);
    try {
      // Get user's recent moods
      const { data: moods, error: moodError } = await supabase
        .from("moods")
        .select("mood_value, mood_emoji")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

      if (moodError) throw moodError;

      // Call edge function to generate AI suggestions
      const { data, error } = await supabase.functions.invoke("generate-wellness-tips", {
        body: { moods: moods || [] },
      });

      if (error) throw error;

      // Save suggestions to database
      if (data?.suggestions) {
        const suggestionsToInsert = data.suggestions.map((suggestion: any) => ({
          user_id: userId,
          content: suggestion.content,
          suggestion_type: suggestion.type,
          based_on_mood: moods?.[0]?.mood_value || null,
        }));

        const { error: insertError } = await supabase
          .from("ai_suggestions")
          .insert(suggestionsToInsert);

        if (insertError) throw insertError;

        toast({
          title: "New suggestions generated!",
          description: "AI has created personalized wellness tips for you.",
        });

        fetchSuggestions();
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to generate suggestions",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-card shadow-soft border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle className="text-2xl">AI Wellness Tips</CardTitle>
        </div>
        <CardDescription>Personalized suggestions based on your mood</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={generateSuggestions}
          disabled={loading}
          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate New Tips
            </>
          )}
        </Button>

        {suggestions.length > 0 && (
          <div className="space-y-3">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className="p-4 bg-muted/50 rounded-lg space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-primary uppercase">
                    {suggestion.suggestion_type}
                  </span>
                </div>
                <p className="text-sm leading-relaxed">{suggestion.content}</p>
              </div>
            ))}
          </div>
        )}

        {suggestions.length === 0 && !loading && (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-sm">Click the button above to get personalized wellness tips</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AISuggestions;