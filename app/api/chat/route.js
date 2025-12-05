import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const { prompt } = await req.json();
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const reply =
      result.response.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    return Response.json({ reply });
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ reply: "⚠ AI Error occurred" });
  }
}
