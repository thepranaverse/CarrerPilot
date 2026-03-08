import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const analyzeResume = async (resumeText) => {
  const prompt = `
You are an expert ATS resume reviewer.

Resume URL: ${resumeText}

Strictly return JSON:

{
 "matchScore": number,
 "missingKeywords": string[],
 "suggestions": string[],
 "verdict": "Strong Match" | "Moderate Match" | "Weak Match",
 "skills": string[]  // extract top 5-8 skills from the resume
}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: prompt }],
  });

  return response.choices[0].message.content;
};
