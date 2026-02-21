import { NextRequest, NextResponse } from "next/server";
import { database } from "@/lib/database";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const applicant = database.applicants.findById(id);
  const scored = database.scoredApplicants.findByApplicantId(id);

  if (!applicant) {
    return NextResponse.json({ error: "Applicant not found" }, { status: 404 });
  }

  return NextResponse.json({
    applicant: {
      ...applicant,
      createdAt: applicant.createdAt.toISOString(),
    },
    scored: scored
      ? {
          ...scored,
          createdAt: scored.createdAt.toISOString(),
        }
      : null,
  });
}
