import { NextResponse } from 'next/server'
import { db } from '@/db'
import { licenseKeys, coursesTable } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'

export async function GET() {
  try {
    const licenses = await db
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
      .orderBy(desc(licenseKeys.createdAt))
    
    return NextResponse.json(licenses)
  } catch (error: any) {
    console.error('Error fetching licenses:', error)
    return NextResponse.json({ error: 'Failed to fetch licenses' }, { status: 500 })
  }
}
