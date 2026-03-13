export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { transcript } = req.body;
  if (!transcript || !transcript.trim()) {
    return res.status(400).json({ error: "No transcript provided" });
  }

  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
  if (!ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: "API key not configured" });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: `You are an expert at reading emotional tone from speech transcripts. Analyze the following transcript of a boss speaking to their team/reports and classify the PRIMARY emotion using ONLY one of these six Inside Out emotions: joy, sadness, anger, fear, disgust, anxiety.

Respond ONLY with valid JSON, no markdown fences, no preamble:
{
  "emotion": "one of: joy, sadness, anger, fear, disgust, anxiety",
  "confidence": "high, medium, or low",
  "reasoning": "2-3 sentences explaining the emotional cues you detected in tone, word choice, and phrasing",
  "signals": "comma-separated list of specific words or phrases from the transcript that reveal the emotion",
  "recommended_action": "2-3 sentences of concrete advice for a junior officer on what to do next given this emotional reading",
  "danger_zone": "1 sentence on what NOT to do right now"
}

TRANSCRIPT:
"${transcript.trim()}"`,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "API error" });
    }

    const text = data.content.map((c) => c.text || "").join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return res.status(200).json(result);
  } catch (err) {
    console.error("Analysis error:", err);
    return res.status(500).json({ error: "Analysis failed" });
  }
}
