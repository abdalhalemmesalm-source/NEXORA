import { NextResponse } from "next/server";
import { z } from "zod";
import { runAI } from "@/lib/ai";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

const schema = z.object({
  provider: z.enum(["gemini"]),
  task: z.enum([
    "summarize",
    "write",
    "ideas",
    "translate",
  ]),
  prompt: z.string().min(3).max(6000),
});

const labels: Record<string, string> = {
  summarize: "text summarization",
  write: "writing",
  ideas: "idea generation",
  translate: "translation",
};

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "يجب تسجيل الدخول أولاً." },
        { status: 401 }
      );
    }

    const body = schema.parse(await req.json());

    const result = await runAI(
      body.prompt,
      labels[body.task]
    );

    const db = await getDb();

    await db.collection("ai_history").insertOne({
      userId: user._id,
      provider: body.provider,
      task: body.task,
      prompt: body.prompt,
      result,
      createdAt: new Date(),
    });

    return NextResponse.json({
      result,
      provider: body.provider,
    });
  } catch (e: any) {
    console.error("NEXORA AI ERROR:", e);

    if (e.message === "GEMINI_NOT_CONFIGURED") {
      return NextResponse.json(
        { error: "GEMINI_NOT_CONFIGURED" },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: e.message || "تعذر تنفيذ الطلب." },
      { status: 400 }
    );
  }
}