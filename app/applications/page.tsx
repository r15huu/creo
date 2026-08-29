import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

function daysSince(date: Date): number {
  const diffInSeconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  return Math.floor(diffInSeconds / (24 * 60 * 60));
}

export default async function ApplicationsPage() {
  const applications = await prisma.application.findMany({
    include: {
      resume: true,
      statusEvents: {
        orderBy: { changedAt: "desc" },
        take: 1,
      },
    },
  });

  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold mb-6">Applications</h1>

      <ul className="space-y-4">
        {applications.map((app) => {
          const latest = app.statusEvents[0];

          return (
            <li key={app.id} className="border rounded-lg p-4">
              <div className="font-medium">{app.company}</div>
              <div className="text-sm text-gray-600">{app.title}</div>
              <div className="mt-2 text-sm">
                Status: {latest?.status ?? "No status yet"}
              </div>
              <div className="text-sm text-gray-600">
                Resume: {app.resume.versionName}
              </div>
              <div className="text-sm text-gray-600">
                {latest ? `${daysSince(latest.changedAt)} days since last change` : ""}
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}