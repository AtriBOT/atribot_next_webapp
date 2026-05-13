import { NextResponse } from 'next/server'
import { db } from '@/db'
import { licenseKeys, coursesTable } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function POST(request: Request) {
  try {
    const { key, userId } = await request.json()
    
    if (!key || !userId) {
      return NextResponse.json({ error: 'Key and userId are required' }, { status: 400 })
    }

    const license = await db.select().from(licenseKeys).where(eq(licenseKeys.key, key))
    if (!license.length) {
      return NextResponse.json({ error: 'License key not found' }, { status: 404 })
    }

    if (license[0].used) {
      return NextResponse.json({ error: 'License key already used' }, { status: 400 })
    }

    const [updated] = await db
      .update(licenseKeys)
      .set({
        assignedUserId: userId,
        used: true,
        activatedAt: new Date(),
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
    console.error('Error assigning license:', error)
    return NextResponse.json({ error: 'Failed to assign license' }, { status: 500 })
  }
}
