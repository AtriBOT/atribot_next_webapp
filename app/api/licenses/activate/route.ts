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

    const { key } = await request.json()
    if (!key) {
      return NextResponse.json({ error: 'License key is required' }, { status: 400 })
    }

    // Find the license key
    const license = await db.select().from(licenseKeys).where(eq(licenseKeys.key, key))
    
    if (!license.length) {
      return NextResponse.json({ error: 'Invalid license key' }, { status: 404 })
    }

    const licenseData = license[0]

    if (licenseData.used) {
      if (licenseData.assignedUserId === userId) {
        return NextResponse.json({ message: 'License already activated for this account', alreadyActive: true })
      }
      return NextResponse.json({ error: 'This license key has already been used' }, { status: 400 })
    }

    // Activate the license
    await db.update(licenseKeys)
      .set({
        used: true,
        assignedUserId: userId,
        activatedAt: new Date(),
      })
      .where(eq(licenseKeys.id, licenseData.id))

    return NextResponse.json({ 
      success: true, 
      message: 'License activated successfully',
      courseId: licenseData.courseId 
    })

  } catch (error: any) {
    console.error('Error activating license:', error)
    return NextResponse.json({ error: 'Failed to activate license' }, { status: 500 })
  }
}
