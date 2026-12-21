import { getResumeStatus } from "@/lib/resume";

export async function GET() {
  return Response.json(getResumeStatus());
}
