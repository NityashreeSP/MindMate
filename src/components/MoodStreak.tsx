import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, Calendar } from "lucide-react";
import { format, differenceInDays, parseISO } from "date-fns";

interface MoodStreakProps {
  userId: string;
}

const MoodStreak = ({ userId }: MoodStreakProps) => {
  const [streak, setStreak] = useState(0);
  const [lastLogged, setLastLogged] = useState<string>("");

  useEffect(() => {
    calculateStreak();
  }, [userId]);

  const calculateStreak = async () => {
    try {
      const { data: moods, error } = await supabase
        .from("moods")
        .select("created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      if (!moods || moods.length === 0) {
        setStreak(0);
        return;
      }

      // Get unique dates
      const uniqueDates = [...new Set(moods.map((m) => format(parseISO(m.created_at), "yyyy-MM-dd")))];
      
      setLastLogged(format(parseISO(moods[0].created_at), "MMM dd, yyyy"));

      // Calculate streak
      let currentStreak = 1;
      const today = new Date();
      
      for (let i = 0; i < uniqueDates.length - 1; i++) {
        const current = parseISO(uniqueDates[i]);
        const next = parseISO(uniqueDates[i + 1]);
        const daysDiff = differenceInDays(current, next);
        
        if (daysDiff === 1) {
          currentStreak++;
        } else {
          break;
        }
      }

      setStreak(currentStreak);
    } catch (error) {
      console.error("Error calculating streak:", error);
    }
  };

  return (
    <Card className="bg-gradient-card shadow-soft border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-accent" />
          <CardTitle className="text-xl">Your Streak</CardTitle>
        </div>
        <CardDescription>Keep logging daily to build your streak</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-4xl font-bold text-accent">{streak}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {streak === 1 ? "day" : "days"} in a row
            </p>
          </div>
          {lastLogged && (
            <div className="text-right">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Last logged</p>
              <p className="text-xs font-medium">{lastLogged}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MoodStreak;