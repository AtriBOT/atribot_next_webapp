import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getUserProjectSubmissions, createProjectSubmission, getUserByClerkId } from "@/db";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const submissions = await getUserProjectSubmissions(userId);
    return NextResponse.json(submissions);
  } catch (error) {
    console.error("Error fetching project submissions:", error);
    return NextResponse.json({ error: "Failed to fetch project submissions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await getUserByClerkId(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const body = await request.json();
    const { projectTitle, courseId, images } = body;

    if (!projectTitle || !courseId || !images || images.length === 0) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const submission = await createProjectSubmission({
      userId: user.id,
      projectTitle,
      courseId,
      images,
    });

    return NextResponse.json(submission, { status: 201 });
  } catch (error) {
    console.error("Error creating project submission:", error);
    return NextResponse.json({ error: "Failed to create project submission" }, { status: 500 });
  }
}
