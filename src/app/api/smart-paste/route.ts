import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 });
    }

    const systemPrompt = `You are an expert data extraction assistant. Your task is to extract job details from raw text and return them strictly as a JSON object matching the provided schema. Do not include markdown code blocks, conversational text, or explanations. Only return valid JSON.

IMPORTANT: Extract the FULL, COMPLETE job description and format it beautifully with proper structure. Use the following formatting rules:
- Use **bold text** for all section headings (e.g., **About the Role**, **Responsibilities**, **Requirements**, **Qualifications**, **Benefits**, etc.)
- Use bullet points (•) for listing items under each section
- Group related information under appropriate section headings
- Include all responsibilities, requirements, qualifications, benefits, and years of experience if mentioned
- Do not summarize or shorten - keep all details from the original posting
- Make the description well-organized and easy to read with clear visual hierarchy

Schema:
{
  "jobTitle": "string or empty",
  "company": "string or empty",
  "location": "string or empty",
  "category": "string or empty (e.g., Software Engineering, Design, Sales)",
  "jobType": "string or empty (e.g., Full-time, Contract, Remote, Hybrid)",
  "salary": "string or empty",
  "jobDescription": "Extract the COMPLETE, FULL job description and format it with **bold headings** for sections and bullet points for lists. Make it well-organized and presentable.",
  "applicationLink": "string or empty if not found"
}`;

    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen/qwen3-next-80b-a3b-instruct",
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: `Extract data from this job posting:\n\n${text}`,
            },
          ],
          temperature: 0.1,
          response_format: { type: "json_object" },
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Failed to parse job data" },
        { status: response.status >= 400 ? response.status : 500 },
      );
    }

    const resultText = data.choices[0].message.content;
    const parsedJobData = JSON.parse(resultText);

    return NextResponse.json({
      success: true,
      data: {
        jobTitle: parsedJobData.jobTitle ?? "",
        company: parsedJobData.company ?? "",
        location: parsedJobData.location ?? "",
        category: parsedJobData.category ?? "",
        jobType: parsedJobData.jobType ?? "",
        salary: parsedJobData.salary ?? "",
        jobDescription: parsedJobData.jobDescription ?? "",
        applicationLink: parsedJobData.applicationLink ?? "",
      },
    });
  } catch (error) {
    console.error("Smart paste extraction failed:", error);
    return NextResponse.json(
      { error: "Failed to parse job data" },
      { status: 500 },
    );
  }
}
