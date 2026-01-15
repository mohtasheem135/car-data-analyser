import { NextResponse } from "next/server";
import { generateExplanation } from "@/lib/geminiExplainer";

export async function POST(req: Request) {
  const body = await req.json();

  const explanation = await generateExplanation(body);

  return NextResponse.json({ explanation });
}
