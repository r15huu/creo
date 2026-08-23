import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const resume = await prisma.resume.create({
    data: { versionName: "test-resume-v1" },
  });

  const allResumes = await prisma.resume.findMany();

  return NextResponse.json({ created: resume, all: allResumes });
}