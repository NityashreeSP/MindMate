import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { moods } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Analyze mood pattern
    const avgMood = moods.length > 0 
      ? moods.reduce((sum: number, m: any) => sum + m.mood_value, 0) / moods.length 
      : 3;
    
    const moodContext = avgMood < 2.5 
      ? "struggling with low mood and needs uplifting support"
      : avgMood < 3.5 
      ? "experiencing neutral to moderate mood and could use gentle encouragement"
      : "feeling good and ready to maintain positive wellness habits";

    // Generate wellness suggestions using Lovable AI
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are a compassionate mental wellness assistant. Provide brief, actionable wellness tips in a warm, supportive tone. Each tip should be 1-2 sentences maximum.",
          },
          {
            role: "user",
            content: `The user is ${moodContext}. Generate 3 personalized wellness suggestions covering: 1) a meditation/mindfulness exercise, 2) a micro-habit for daily wellness, and 3) a stress relief activity. Format each as: {type}: {content}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("Failed to generate suggestions");
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || "";

    // Parse the AI response into structured suggestions
    const suggestions = [];
    const lines = aiResponse.split('\n').filter((line: string) => line.trim());
    
    for (const line of lines.slice(0, 3)) {
      if (line.includes(':')) {
        const [type, ...contentParts] = line.split(':');
        const content = contentParts.join(':').trim();
        
        suggestions.push({
          type: type.trim().replace(/^\d+\.\s*/, ''),
          content: content.replace(/^["']|["']$/g, ''),
        });
      }
    }

    // Ensure we have 3 suggestions
    while (suggestions.length < 3) {
      const defaultSuggestions = [
        { type: "Meditation", content: "Take 5 deep breaths, focusing on the sensation of air entering and leaving your body." },
        { type: "Micro-Habit", content: "Drink a glass of water mindfully first thing in the morning." },
        { type: "Stress Relief", content: "Step outside for a brief walk and notice three things you can see, hear, and feel." },
      ];
      suggestions.push(defaultSuggestions[suggestions.length]);
    }

    return new Response(
      JSON.stringify({ suggestions: suggestions.slice(0, 3) }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in generate-wellness-tips:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { 
        status: 500, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});