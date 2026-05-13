import { NextResponse } from 'next/server'
import { db } from '@/db'
import { coursesTable } from '@/db/schema'

export async function GET() {
  try {
    const courses = await db.select({
      id: coursesTable.id,
      title: coursesTable.name,
    }).from(coursesTable)
    
    return NextResponse.json(courses)
  } catch (error: any) {
    console.error('Error fetching courses:', error)
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 })
  }
}
