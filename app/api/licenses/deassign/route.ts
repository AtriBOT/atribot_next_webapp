import { NextResponse } from 'next/server'
import { db } from '@/db'
import { licenseKeys, coursesTable } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function POST(request: Request) {
  try {
    const { key } = await request.json()
    
    if (!key) {
      return NextResponse.json({ error: 'Key is required' }, { status: 400 })
    }

    const license = await db.select().from(licenseKeys).where(eq(licenseKeys.key, key))
    if (!license.length) {
      return NextResponse.json({ error: 'License key not found' }, { status: 404 })
    }

    const [updated] = await db
      .update(licenseKeys)
      .set({
        assignedUserId: null,
        used: false,
        activatedAt: null,
        deactivatedAt: new Date(),
      })
      .where(eq(licenseKeys.key, key))
      .returning()

    // Get the updated record with course title
    const [result] = await db
      .select({
        id: licenseKeys.id,
        key: licenseKeys.key,
        courseId: licenseKeys.courseId,
        used: licenseKeys.used,
        assignedUserId: licenseKeys.assignedUserId,
        createdAt: licenseKeys.createdAt,
        courseTitle: coursesTable.name,
      })
      .from(licenseKeys)
      .leftJoin(coursesTable, eq(licenseKeys.courseId, coursesTable.id))
      .where(eq(licenseKeys.id, updated.id))

    return NextResponse.json(result)
  } catch (error: any) {
    console.error('Error deassigning license:', error)
    return NextResponse.json({ error: 'Failed to deassign license' }, { status: 500 })
  }
}
