import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { songName } = await req.json();
    if (!songName || typeof songName !== "string" || songName.trim().length === 0) {
      return new Response(JSON.stringify({ error: "Song name is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const trimmed = songName.trim().slice(0, 200);

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a music mood analysis AI. Given a song name (and optionally artist), you must:
1. Predict the mood of the song as one of: Happy, Calm, Energetic, Sad
2. Provide probability scores for each mood (must sum to 1.0)
3. Suggest 5 similar songs that have the same vibe/mood

Respond ONLY with valid JSON in this exact format:
{
  "song": "Song Name",
  "artist": "Artist Name (best guess)",
  "predictedMood": "Happy",
  "probabilities": { "Happy": 0.65, "Calm": 0.15, "Energetic": 0.12, "Sad": 0.08 },
  "moodExplanation": "Brief explanation of why this mood was predicted",
  "similarSongs": [
    { "name": "Song 1", "artist": "Artist 1", "mood": "Happy" },
    { "name": "Song 2", "artist": "Artist 2", "mood": "Happy" },
    { "name": "Song 3", "artist": "Artist 3", "mood": "Happy" },
    { "name": "Song 4", "artist": "Artist 4", "mood": "Happy" },
    { "name": "Song 5", "artist": "Artist 5", "mood": "Happy" }
  ]
}

Do NOT include any text outside the JSON. Only output valid JSON.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze the mood of this song: "${trimmed}"` },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No content in AI response");
    }

    // Parse JSON from AI response (handle potential markdown code blocks)
    let parsed;
    try {
      const jsonStr = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      parsed = JSON.parse(jsonStr);
    } catch {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse AI response");
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("predict-song error:", e);
    const message = e instanceof Error ? e.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
