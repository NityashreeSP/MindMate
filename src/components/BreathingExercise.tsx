import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wind, Play, Pause } from "lucide-react";

const BreathingExercise = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          // Move to next phase
          if (phase === "inhale") {
            setPhase("hold");
            return 4;
          } else if (phase === "hold") {
            setPhase("exhale");
            return 4;
          } else {
            setPhase("inhale");
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setPhase("inhale");
      setCount(4);
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "bg-secondary";
      case "hold":
        return "bg-accent";
      case "exhale":
        return "bg-primary";
    }
  };

  return (
    <Card className="bg-gradient-card shadow-soft border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Wind className="h-5 w-5 text-primary" />
          <CardTitle className="text-2xl">Breathing Exercise</CardTitle>
        </div>
        <CardDescription>4-4-4 breathing technique for calm</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Visual Circle */}
        <div className="flex justify-center">
          <div
            className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-1000 ${
              isActive ? getPhaseColor() : "bg-muted"
            } ${isActive ? "scale-110" : "scale-100"}`}
          >
            <div className="text-center text-white">
              <p className="text-4xl font-bold">{count}</p>
              <p className="text-sm uppercase tracking-wider mt-2">
                {isActive ? phase : "Ready"}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <Button
          onClick={toggleExercise}
          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
        >
          {isActive ? (
            <>
              <Pause className="mr-2 h-4 w-4" />
              Stop
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Start
            </>
          )}
        </Button>

        {/* Instructions */}
        {!isActive && (
          <div className="text-center text-sm text-muted-foreground space-y-1">
            <p>Inhale for 4 seconds</p>
            <p>Hold for 4 seconds</p>
            <p>Exhale for 4 seconds</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BreathingExercise;