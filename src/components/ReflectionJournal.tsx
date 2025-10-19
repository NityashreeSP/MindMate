import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { BookOpen } from "lucide-react";
import { format } from "date-fns";

interface ReflectionJournalProps {
  userId: string;
}

interface Reflection {
  id: string;
  content: string;
  created_at: string;
}

const ReflectionJournal = ({ userId }: ReflectionJournalProps) => {
  const [content, setContent] = useState("");
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchReflections();
  }, [userId]);

  const fetchReflections = async () => {
    try {
      const { data, error } = await supabase
        .from("reflections")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) throw error;
      setReflections(data || []);
    } catch (error) {
      console.error("Error fetching reflections:", error);
    }
  };

  const handleSubmit = async () => {
    if (!content.trim()) {
      toast({
        title: "Empty reflection",
        description: "Please write something before saving",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("reflections").insert({
        user_id: userId,
        content: content.trim(),
      });

      if (error) throw error;

      toast({
        title: "Reflection saved!",
        description: "Your thoughts have been recorded.",
      });

      setContent("");
      fetchReflections();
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
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <CardTitle className="text-2xl">Daily Reflection</CardTitle>
        </div>
        <CardDescription>Journal your thoughts and feelings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Input Area */}
        <div className="space-y-2">
          <Textarea
            placeholder="What's on your mind today?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[120px] border-primary/20 focus:border-primary resize-none"
          />
          <Button
            onClick={handleSubmit}
            disabled={loading || !content.trim()}
            className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
          >
            {loading ? "Saving..." : "Save Reflection"}
          </Button>
        </div>

        {/* Recent Reflections */}
        {reflections.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-primary/10">
            <h3 className="text-sm font-medium text-muted-foreground">Recent Reflections</h3>
            {reflections.map((reflection) => (
              <div
                key={reflection.id}
                className="p-3 bg-muted/50 rounded-lg space-y-1"
              >
                <p className="text-sm">{reflection.content}</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(reflection.created_at), "MMM dd, yyyy")}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ReflectionJournal;