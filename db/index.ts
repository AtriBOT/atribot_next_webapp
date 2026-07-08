import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { kitsTable, coursesTable, usersTable, studentProfilesTable, licenseKeys } from './schema';
import { eq, sql, and } from 'drizzle-orm';

const connectionString = neon(process.env.DATABASE_URL!);
export const db = drizzle({ client: connectionString });

export async function getAllKits() {
  const kits = await db.select().from(kitsTable).orderBy(kitsTable.order);
  return kits;
}

export async function getKitBySlug(slug: string) {
  const kitsData = await db.select({
    id: kitsTable.id,
    slug: kitsTable.slug,
    name: kitsTable.name,
    description: kitsTable.description,
    images: kitsTable.images,
    price: kitsTable.price,
    offerPrice: kitsTable.offerPrice,
    components: kitsTable.components,
    testimonials: kitsTable.testimonials,
    faqs: kitsTable.faqs,
    courseId: kitsTable.courseId,
    createdAt: kitsTable.createdAt,
    updatedAt: kitsTable.updatedAt,
    course: {
      id: coursesTable.id,
      slug: coursesTable.slug,
      name: coursesTable.name,
      description: coursesTable.description,
      image: coursesTable.image,
      whatYouWillLearn: coursesTable.whatYouWillLearn,
      createdAt: coursesTable.createdAt,
      updatedAt: coursesTable.updatedAt
    }
  })
  .from(kitsTable)
  .leftJoin(coursesTable, eq(kitsTable.courseId, coursesTable.id))
  .where(eq(kitsTable.slug, slug));
  
  // Transform the data to include learningOutcomes from course data
  const kits = kitsData.map(kit => ({
    ...kit,
    learningOutcomes: kit.course?.whatYouWillLearn?.map((outcome: string) => ({ title: outcome })) || null
  }));
  
  return kits[0];
}

export async function getUserByClerkId(clerkId: string) {
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
  return user[0];
}

export async function getStudentProfileByUserId(userId: number) {
  const profile = await db.select().from(studentProfilesTable).where(eq(studentProfilesTable.userId, userId));
  return profile[0];
}

export async function createStudentProfile(data: {
  userId: number;
  studentId: string;
  fullName?: string;
  dateOfBirth?: string;
  gender?: string;
  class?: string;
  schoolName?: string;
  parentName?: string;
  parentRelationship?: string;
  parentMobileNumber?: string;
  studentImageUrl?: string;
  currentLevel?: number;
  onboardingComplete?: boolean;
}) {
  const profile = await db.insert(studentProfilesTable).values(data).returning();
  return profile[0];
}

export async function updateStudentProfile(
  userId: number,
  data: Partial<{
    fullName?: string;
    dateOfBirth?: string;
    gender?: string;
    class?: string;
    schoolName?: string;
    parentName?: string;
    parentRelationship?: string;
    parentMobileNumber?: string;
    studentImageUrl?: string;
    currentLevel?: number;
    onboardingComplete?: boolean;
  }>
) {
  const profile = await db
    .update(studentProfilesTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(studentProfilesTable.userId, userId))
    .returning();
  return profile[0];
}

export async function getUserActiveCourses(clerkUserId: string) {
  const activeLicenses = await db
    .select({
      courseId: licenseKeys.courseId,
      course: {
        id: coursesTable.id,
        name: coursesTable.name,
        slug: coursesTable.slug,
        description: coursesTable.description,
        image: coursesTable.image,
        whatYouWillLearn: coursesTable.whatYouWillLearn,
        createdAt: coursesTable.createdAt,
        updatedAt: coursesTable.updatedAt
      }
    })
    .from(licenseKeys)
    .innerJoin(coursesTable, eq(licenseKeys.courseId, coursesTable.id))
    .where(
      and(
        eq(licenseKeys.assignedUserId, clerkUserId),
        eq(licenseKeys.used, true)
      )
    );
  return activeLicenses;
}

export async function getAllCourses() {
  return db.select().from(coursesTable).orderBy(coursesTable.order);
}
