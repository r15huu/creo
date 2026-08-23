import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const resume = await prisma.resume.findFirst();

  if (!resume) {
    return NextResponse.json(
      { error: "No resume found — hit /api/test-db first to create one." },
      { status: 400 }
    );
  }

  const application = await prisma.application.create({
    data: {
      title: "Backend Engineer",
      company: "Test Co",
      portal: "LinkedIn",
      jdLink: "https://example.com/job/123",
      appliedAt: new Date(),
      resumeId: resume.id,
      statusEvents: {
        create: { status: "APPLIED" },
      },
    },
    include: {
      statusEvents: true,
    },
  });

  return NextResponse.json(application);
}