import OpenAI from "openai";

/**
 * OpenAI client
 */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Clean AI output (remove ```json ``` wrappers)
 */
const cleanJSON = (text = "") => {
  return text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
};

/**
 * Calculate ATS Score
 * Formula:
 * matched / (matched + missing) * 100
 */
const calculateATSScore = (matched = [], missing = []) => {
  const total = matched.length + missing.length;
  if (total === 0) return 0;
  return Math.round((matched.length / total) * 100);
};

/**
 * Analyze Resume vs Job Description using OpenAI
 */
export const analyzeResume = async (resumeText, jobDesc) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0,
    messages: [
      {
        role: "system",
        content:
          "You are an ATS resume analyzer. Respond ONLY with valid JSON. No markdown, no explanations.",
      },
      {
        role: "user",
        content: `
Return JSON ONLY in this exact format:
{
  "matched_keywords": [],
  "missing_keywords": [],
  "strengths": [],
  "improvements": []
}

Resume:
${resumeText}

Job Description:
${jobDesc}
`,
      },
    ],
  });

  // Raw AI response
  const raw = response.choices[0].message.content;

  // Clean markdown if any
  const cleaned = cleanJSON(raw);

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (error) {
    console.error("❌ AI returned invalid JSON:");
    console.error(raw);
    throw new Error("Invalid JSON returned from AI");
  }

  // Calculate ATS Score
  const atsScore = calculateATSScore(
    parsed.matched_keywords,
    parsed.missing_keywords
  );

  // Final response
  return {
    atsScore,
    matched_keywords: parsed.matched_keywords || [],
    missing_keywords: parsed.missing_keywords || [],
    strengths: parsed.strengths || [],
    improvements: parsed.improvements || [],
  };
};
