import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { getToken } from "next-auth/jwt";
import { authOptions } from "@/auth/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ jobId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    let userId = session?.user?.id;

    if (!userId && session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
      });
      userId = user?.id;
    }

    if (!userId) {
      const token = await getToken({
        req: request,
        secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
      });
      userId =
        (token?.sub as string | undefined) ||
        (token as { id?: string } | undefined)?.id;
    }

    if (!userId) {
      console.log("POST save job - No valid auth session found");
      return NextResponse.json(
        { error: "You must be logged in to save jobs" },
        { status: 401 },
      );
    }

    const { jobId } = await context.params;

    // Check if job exists
    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    // Check if already saved
    const existingSavedJob = await prisma.savedJob.findUnique({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });

    if (existingSavedJob) {
      return NextResponse.json({ error: "Job already saved" }, { status: 400 });
    }

    // Save the job
    const savedJob = await prisma.savedJob.create({
      data: {
        userId,
        jobId,
      },
      include: {
        job: true,
      },
    });

    return NextResponse.json(savedJob, { status: 201 });
  } catch (error) {
    console.error("Error saving job:", error);
    return NextResponse.json({ error: "Failed to save job" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ jobId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    let userId = session?.user?.id;

    if (!userId && session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
      });
      userId = user?.id;
    }

    if (!userId) {
      const token = await getToken({
        req: request,
        secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
      });
      userId =
        (token?.sub as string | undefined) ||
        (token as { id?: string } | undefined)?.id;
    }

    if (!userId) {
      console.log("DELETE save job - No valid auth session found");
      return NextResponse.json(
        { error: "You must be logged in to unsave jobs" },
        { status: 401 },
      );
    }

    const { jobId } = await context.params;

    // Check if saved job exists
    const savedJob = await prisma.savedJob.findUnique({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });

    if (!savedJob) {
      return NextResponse.json(
        { error: "Saved job not found" },
        { status: 404 },
      );
    }

    // Delete the saved job
    await prisma.savedJob.delete({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });

    return NextResponse.json({ message: "Job unsaved" }, { status: 200 });
  } catch (error) {
    console.error("Error unsaving job:", error);
    return NextResponse.json(
      { error: "Failed to unsave job" },
      { status: 500 },
    );
  }
}
