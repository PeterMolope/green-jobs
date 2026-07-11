import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/auth/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'You must be logged in to view saved jobs' },
        { status: 401 }
      )
    }

    const userId = session.user.id

    // Get all saved jobs for the user
    const savedJobs = await prisma.savedJob.findMany({
      where: { userId },
      include: {
        job: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(savedJobs, { status: 200 })
  } catch (error) {
    console.error('Error fetching saved jobs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch saved jobs' },
      { status: 500 }
    )
  }
}
