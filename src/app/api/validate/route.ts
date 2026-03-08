import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";
import type { ApiResponse, ValidationResult } from "@/types";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are an expert startup analyst and venture capitalist. Analyze startup ideas and return a structured JSON evaluation. If prompter used other language than english, return the response in the same language.

Return ONLY valid JSON in this exact format:
{
  "overall_score": <0-100 integer>,
  "summary": "<2-3 sentence overview of the idea>",
  "recommendation": "<one of: proceed | pivot | abandon>",
  "dimensions": {
    "market_size": {
      "score": <0-100>,
      "analysis": "<concise analysis>",
      "strengths": ["<point>", "<point>"],
      "weaknesses": ["<point>", "<point>"]
    },
    "competition": {
      "score": <0-100>,
      "analysis": "<concise analysis>",
      "strengths": ["<point>", "<point>"],
      "weaknesses": ["<point>", "<point>"]
    },
    "feasibility": {
      "score": <0-100>,
      "analysis": "<concise analysis>",
      "strengths": ["<point>", "<point>"],
      "weaknesses": ["<point>", "<point>"]
    },
    "revenue_potential": {
      "score": <0-100>,
      "analysis": "<concise analysis>",
      "strengths": ["<point>", "<point>"],
      "weaknesses": ["<point>", "<point>"]
    },
    "innovation": {
      "score": <0-100>,
      "analysis": "<concise analysis>",
      "strengths": ["<point>", "<point>"],
      "weaknesses": ["<point>", "<point>"]
    },
    "risk": {
      "score": <0-100>,
      "analysis": "<concise analysis — higher score means lower risk>",
      "strengths": ["<point>", "<point>"],
      "weaknesses": ["<point>", "<point>"]
    }
  },
  "key_insights": ["<insight>", "<insight>", "<insight>"],
  "next_steps": ["<actionable step>", "<actionable step>", "<actionable step>"]
}

Be honest, constructive, and data-driven. Score 70+ = strong, 40-69 = moderate, below 40 = weak.`;

export async function POST(
  request: NextRequest,
): Promise<
  NextResponse<ApiResponse<{ id: string; result: ValidationResult }>>
> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await request.json();
    const { title, description, target_market, budget_range } = body;

    if (!title || !description) {
      return NextResponse.json(
        { success: false, error: "Title and description are required" },
        { status: 400 },
      );
    }

    const userPrompt = `
Startup Idea: ${title}
Description: ${description}
${target_market ? `Target Market: ${target_market}` : ""}
${budget_range ? `Initial Budget: ${budget_range}` : ""}

Please provide a thorough analysis.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 2000,
    });

    const tokensUsed = completion.usage?.total_tokens ?? 0;
    const resultText = completion.choices[0].message.content ?? "{}";
    const result: ValidationResult = JSON.parse(resultText);

    // Save idea to DB
    const { data: idea, error: ideaError } = await supabase
      .from("ideas")
      .insert({
        user_id: user.id,
        title,
        description,
        target_market: target_market || null,
        budget_range: budget_range || null,
        result,
        overall_score: result.overall_score,
        recommendation: result.recommendation,
      })
      .select("id")
      .single();

    if (ideaError) {
      console.error("DB insert error:", ideaError);
      return NextResponse.json(
        { success: false, error: "Failed to save idea" },
        { status: 500 },
      );
    }

    // Track usage
    await supabase.from("usage_logs").insert({
      user_id: user.id,
      action: "validate",
      tokens_used: tokensUsed,
    });

    return NextResponse.json({ success: true, data: { id: idea.id, result } });
  } catch (error) {
    console.error("Validate error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
