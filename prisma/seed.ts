import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Reference data — upsert, safe to run any number of times
  const resume = await prisma.resume.upsert({
    where: { versionName: "resume_v1_fullstack" },
    update: {},
    create: { versionName: "resume_v1_fullstack" },
  });

  // Log-like data — wipe and recreate, since nothing here is naturally unique
  await prisma.statusEvent.deleteMany();
  await prisma.application.deleteMany();

  await prisma.application.create({
    data: {
      title: "Backend Engineer",
      company: "Acme Corp",
      portal: "LinkedIn",
      jdLink: "https://example.com/job/acme-backend",
      appliedAt: new Date("2026-08-01"),
      resumeId: resume.id,
      statusEvents: {
        create: [
          { status: "APPLIED", changedAt: new Date("2026-08-01") },
          { status: "OA", changedAt: new Date("2026-08-05") },
        ],
      },
    },
  });

  await prisma.application.create({
    data: {
      title: "Frontend Engineer",
      company: "Globex Inc",
      portal: "Company Website",
      jdLink: "https://example.com/job/globex-frontend",
      appliedAt: new Date("2026-07-20"),
      resumeId: resume.id,
      statusEvents: {
        create: [
          { status: "APPLIED", changedAt: new Date("2026-07-20") },
          { status: "OA", changedAt: new Date("2026-07-25") },
          { status: "REJECTED", changedAt: new Date("2026-08-02") },
        ],
      },
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });