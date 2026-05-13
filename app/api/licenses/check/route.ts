import { NextResponse } from 'next/server'
import { db } from '@/db'
import { licenseKeys } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { auth } from '@clerk/nextjs/server'

export async function GET(request: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ hasAccess: false })
    }

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')

    if (!courseId) {
      return NextResponse.json({ error: 'courseId is required' }, { status: 400 })
    }

    const license = await db.select()
      .from(licenseKeys)
      .where(
        and(
          eq(licenseKeys.assignedUserId, userId),
          eq(licenseKeys.courseId, parseInt(courseId)),
          eq(licenseKeys.used, true)
        )
      )

    return NextResponse.json({ hasAccess: license.length > 0 })

  } catch (error: any) {
    console.error('Error checking license:', error)
    return NextResponse.json({ error: 'Failed to check license' }, { status: 500 })
  }
}
