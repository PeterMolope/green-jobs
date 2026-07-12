import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { success: false, error: "No text provided." },
        { status: 400 },
      );
    }

    const apiKey =
      process.env.NVIDIA_API_KEY ||
      process.env.OPENROUTER_API_KEY ||
      process.env.GEMINI_API_KEY ||
      process.env.AI_API_KEY ||
      process.env.API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Missing model API key. Configure NVIDIA_API_KEY or OPENROUTER_API_KEY in the deployment environment.",
        },
        { status: 500 },
      );
    }

    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen/qwen3-next-80b-a3b-instruct:free",
          messages: [
            {
              role: "system",
              content: `You are a strict JSON extraction engine for job posting text. Extract the job details from the provided raw posting text and return ONLY valid JSON with the following exact fields: jobTitle (string), company (string), location (string), category (string), jobType (string), salary (string, optional), jobDescription (string), applicationLink (string). If a field is not clearly present, use an empty string. The jobDescription must be a clean, well-formatted breakdown of the role, responsibilities, requirements, and benefits parsed from the source text. The applicationLink must be the source apply URL if present; otherwise use an empty string. Do not include markdown, comments, or extra text.`,
            },
            {
              role: "user",
              content: text,
            },
          ],
          temperature: 0.6,
          top_p: 0.7,
          max_tokens: 4096,
          stream: false,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error?.message || "Model request failed.");
    }

    const content = data?.choices?.[0]?.message?.content || "";
    const cleaned = content.replace(/```json|```/g, "").trim();

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error("The AI response was not valid JSON.");
    }

    return NextResponse.json({
      success: true,
      data: {
        jobTitle: parsed.jobTitle ?? "",
        company: parsed.company ?? "",
        location: parsed.location ?? "",
        category: parsed.category ?? "",
        jobType: parsed.jobType ?? "",
        salary: parsed.salary ?? "",
        jobDescription: parsed.jobDescription ?? "",
        applicationLink: parsed.applicationLink ?? "",
      },
    });
  } catch (error) {
    console.error("Smart paste extraction failed:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Unknown extraction error.",
      },
      { status: 500 },
    );
  }
}
