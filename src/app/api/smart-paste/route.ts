import { NextResponse } from "next/server";

type OpenRouterResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

function extractJsonObject(content: string): Record<string, unknown> {
  const trimmed = content.trim();

  if (!trimmed) {
    throw new Error("The AI response was empty.");
  }

  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidates = [fencedMatch?.[1] ?? trimmed];

  const tryParse = (value: string) => {
    const normalized = value.trim();
    if (!normalized) {
      return null;
    }

    try {
      return JSON.parse(normalized);
    } catch {
      // Try to recover a balanced JSON object from the candidate text.
    }

    const startIndex = normalized.indexOf("{");
    if (startIndex === -1) {
      return null;
    }

    let depth = 0;
    let inString = false;
    let escaped = false;

    for (let index = startIndex; index < normalized.length; index += 1) {
      const character = normalized[index];

      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (character === "\\") {
          escaped = true;
        } else if (character === '"') {
          inString = false;
        }
        continue;
      }

      if (character === '"') {
        inString = true;
      } else if (character === "{") {
        depth += 1;
      } else if (character === "}") {
        depth -= 1;
        if (depth === 0) {
          const candidateJson = normalized.slice(startIndex, index + 1);
          try {
            return JSON.parse(candidateJson);
          } catch {
            return null;
          }
        }
      }
    }

    return null;
  };

  for (const candidate of candidates) {
    const parsed = tryParse(candidate);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  }

  throw new Error("The AI response was not valid JSON.");
}

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { success: false, error: "No text provided." },
        { status: 400 },
      );
    }

    const incomingAuthHeader = request.headers.get("authorization");
    const apiKey = (
      process.env.OPENROUTER_API_KEY?.trim() ||
      process.env.OPENAI_API_KEY?.trim() ||
      incomingAuthHeader?.replace(/^Bearer\s+/i, "") ||
      request.headers.get("x-openrouter-key")?.trim() ||
      request.headers.get("x-api-key")?.trim()
    )?.trim();

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing Authentication header",
        },
        { status: 401 },
      );
    }

    const referer =
      request.headers.get("origin") ||
      process.env.NEXTAUTH_URL ||
      "https://green-jobs-a75e.onrender.com";
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": referer,
          "X-Title": "Green Jobs",
        },
        body: JSON.stringify({
          model: "qwen/qwen3-next-80b-a3b-instruct",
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
          temperature: 0,
          max_tokens: 4096,
          stream: false,
          response_format: { type: "json_object" },
        }),
      },
    );

    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    const responseData = data as OpenRouterResponse | null;
    const errorMessage = responseData?.error?.message;

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          error:
            errorMessage ||
            `Model request failed with status ${response.status}.`,
        },
        { status: response.status >= 400 ? response.status : 500 },
      );
    }

    const content = responseData?.choices?.[0]?.message?.content || "";
    const parsed = extractJsonObject(content);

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
