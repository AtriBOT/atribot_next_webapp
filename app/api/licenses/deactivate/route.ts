import { NextResponse } from 'next/server'
import { db } from '@/db'
import { licenseKeys } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { auth } from '@clerk/nextjs/server'

export async function POST(request: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { courseId } = await request.json()
    if (!courseId) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 })
    }

    // Find the active license for this user and course
    const license = await db.select()
      .from(licenseKeys)
      .where(
        and(
          eq(licenseKeys.assignedUserId, userId),
          eq(licenseKeys.courseId, parseInt(courseId)),
          eq(licenseKeys.used, true)
        )
      )
    
    if (!license.length) {
      return NextResponse.json({ error: 'No active license found for this course' }, { status: 404 })
    }

    // Deactivate the license
    await db.update(licenseKeys)
      .set({
        used: false,
        assignedUserId: null,
        activatedAt: null,
        deactivatedAt: new Date(),
      })
      .where(eq(licenseKeys.id, license[0].id))

    return NextResponse.json({ 
      success: true, 
      message: 'License deactivated successfully' 
    })

  } catch (error: any) {
    console.error('Error deactivating license:', error)
    return NextResponse.json({ error: 'Failed to deactivate license' }, { status: 500 })
  }
}
