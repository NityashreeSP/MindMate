import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { subDays } from "date-fns";

interface WeeklySummaryProps {
  userId: string;
}

const WeeklySummary = ({ userId }: WeeklySummaryProps) => {
  const [avgMood, setAvgMood] = useState<number | null>(null);
  const [trend, setTrend] = useState<"up" | "down" | "stable">("stable");
  const [totalLogs, setTotalLogs] = useState(0);

  useEffect(() => {
    fetchWeeklySummary();
  }, [userId]);

  const fetchWeeklySummary = async () => {
    try {
      const sevenDaysAgo = subDays(new Date(), 7).toISOString();

      const { data: moods, error } = await supabase
        .from("moods")
        .select("mood_value, created_at")
        .eq("user_id", userId)
        .gte("created_at", sevenDaysAgo)
        .order("created_at", { ascending: true });

      if (error) throw error;

      if (!moods || moods.length === 0) {
        setAvgMood(null);
        setTotalLogs(0);
        return;
      }

      setTotalLogs(moods.length);

      // Calculate average
      const avg = moods.reduce((sum, m) => sum + m.mood_value, 0) / moods.length;
      setAvgMood(Number(avg.toFixed(1)));

      // Calculate trend (compare first half to second half)
      const midpoint = Math.floor(moods.length / 2);
      const firstHalf = moods.slice(0, midpoint);
      const secondHalf = moods.slice(midpoint);

      if (firstHalf.length > 0 && secondHalf.length > 0) {
        const firstAvg = firstHalf.reduce((sum, m) => sum + m.mood_value, 0) / firstHalf.length;
        const secondAvg = secondHalf.reduce((sum, m) => sum + m.mood_value, 0) / secondHalf.length;

        if (secondAvg > firstAvg + 0.3) {
          setTrend("up");
        } else if (secondAvg < firstAvg - 0.3) {
          setTrend("down");
        } else {
          setTrend("stable");
        }
      }
    } catch (error) {
      console.error("Error fetching weekly summary:", error);
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-8 w-8 text-secondary" />;
      case "down":
        return <TrendingDown className="h-8 w-8 text-destructive" />;
      case "stable":
        return <Minus className="h-8 w-8 text-muted-foreground" />;
    }
  };

  const getTrendText = () => {
    switch (trend) {
      case "up":
        return "Your mood is improving!";
      case "down":
        return "Consider extra self-care";
      case "stable":
        return "Your mood is stable";
    }
  };

  return (
    <Card className="bg-gradient-card shadow-soft border-primary/10">
      <CardHeader>
        <CardTitle className="text-xl">This Week</CardTitle>
        <CardDescription>Your 7-day mood summary</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Average Mood</p>
              <p className="text-3xl font-bold text-primary">
                {avgMood !== null ? avgMood : "-"}
              </p>
            </div>
            <div className="text-center">
              {getTrendIcon()}
              <p className="text-xs mt-1 text-muted-foreground">{getTrendText()}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-primary/10">
            <p className="text-sm text-muted-foreground">
              Total mood logs: <span className="font-semibold text-foreground">{totalLogs}</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeeklySummary;