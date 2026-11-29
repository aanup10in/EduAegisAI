import { NextResponse } from "next/server";
import { getUpcomingExams } from "@/data/competitiveExams";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const classParam = searchParams.get("class");
  const subjectParam = searchParams.get("subject");
  const scopeParam = searchParams.get("scope");

  const classNum = classParam ? parseInt(classParam, 10) : undefined;
  const subject = subjectParam && subjectParam !== "All" ? subjectParam : undefined;
  const scope = scopeParam && scopeParam !== "All" ? scopeParam : undefined;

  const now = new Date();
  const exams = getUpcomingExams(now, classNum, subject, scope);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentDateDisplay = `${months[now.getMonth()]} ${String(now.getDate()).padStart(2, "0")}, ${now.getFullYear()}`;
  const refreshedAtDisplay = now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  return NextResponse.json({
    success: true,
    currentDate: now.toISOString().split("T")[0],
    currentDateDisplay,
    refreshedAt: now.toISOString(),
    refreshedAtDisplay: `${refreshedAtDisplay} IST`,
    totalUpcoming: exams.length,
    exams,
  });
}
