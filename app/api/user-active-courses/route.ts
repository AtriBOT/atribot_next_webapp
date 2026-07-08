import { NextResponse } from 'next/server'
import { getUserActiveCourses } from '@/db'
import { auth } from '@clerk/nextjs/server'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const activeCourses = await getUserActiveCourses(userId)
    return NextResponse.json(activeCourses)
  } catch (error) {
    console.error('Error fetching active courses:', error)
    return NextResponse.json({ error: 'Failed to fetch active courses' }, { status: 500 })
  }
}
