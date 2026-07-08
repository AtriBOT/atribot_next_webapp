import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { kitsTable, coursesTable, usersTable, studentProfilesTable, projectSubmissions, licenseKeys, badgesTable, userBadgesTable } from './schema';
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

export async function getUserProjectSubmissions(clerkUserId: string) {
  const user = await getUserByClerkId(clerkUserId);
  if (!user) return [];

  const submissions = await db
    .select({
      id: projectSubmissions.id,
      projectTitle: projectSubmissions.projectTitle,
      courseId: projectSubmissions.courseId,
      courseName: coursesTable.name,
      images: projectSubmissions.images,
      status: projectSubmissions.status,
      teacherFeedback: projectSubmissions.teacherFeedback,
      createdAt: projectSubmissions.createdAt,
    })
    .from(projectSubmissions)
    .innerJoin(coursesTable, eq(projectSubmissions.courseId, coursesTable.id))
    .where(eq(projectSubmissions.userId, user.id))
    .orderBy(projectSubmissions.createdAt);

  return submissions;
}

export async function createProjectSubmission(data: {
  userId: number;
  projectTitle: string;
  courseId: number;
  images: string[];
}) {
  const submission = await db.insert(projectSubmissions).values({
    ...data,
  }).returning();
  
  // Check for new badges to award
  await checkAndAwardBadges(data.userId, submission[0].id);
  
  return submission[0];
}

export async function getAllBadges() {
  return db.select().from(badgesTable).orderBy(badgesTable.order);
}

export async function getUserBadges(clerkUserId: string) {
  const user = await getUserByClerkId(clerkUserId);
  if (!user) return [];

  const userBadges = await db
    .select({
      id: userBadgesTable.id,
      badgeId: userBadgesTable.badgeId,
      userId: userBadgesTable.userId,
      projectSubmissionId: userBadgesTable.projectSubmissionId,
      earnedAt: userBadgesTable.earnedAt,
      badge: {
        id: badgesTable.id,
        name: badgesTable.name,
        description: badgesTable.description,
        image: badgesTable.image,
        type: badgesTable.type,
        requirementType: badgesTable.requirementType,
        requirementValue: badgesTable.requirementValue,
        courseId: badgesTable.courseId,
      }
    })
    .from(userBadgesTable)
    .innerJoin(badgesTable, eq(userBadgesTable.badgeId, badgesTable.id))
    .where(eq(userBadgesTable.userId, user.id))
    .orderBy(userBadgesTable.earnedAt);

  return userBadges;
}

export async function checkAndAwardBadges(userId: number, newProjectSubmissionId?: number) {
  const userSubmissions = await db
    .select()
    .from(projectSubmissions)
    .where(eq(projectSubmissions.userId, userId));

  const userEarnedBadges = await db
    .select()
    .from(userBadgesTable)
    .where(eq(userBadgesTable.userId, userId));

  const earnedBadgeIds = new Set(userEarnedBadges.map(b => b.badgeId));
  const allBadges = await getAllBadges();

  for (const badge of allBadges) {
    if (earnedBadgeIds.has(badge.id)) continue;

    let shouldAward = false;

    switch (badge.requirementType) {
      case "project_count":
        shouldAward = userSubmissions.length >= badge.requirementValue;
        break;
      case "approved_projects":
        const approvedCount = userSubmissions.filter(s => s.status === "approved").length;
        shouldAward = approvedCount >= badge.requirementValue;
        break;
      default:
        break;
    }

    if (shouldAward) {
      await db.insert(userBadgesTable).values({
        userId,
        badgeId: badge.id,
        projectSubmissionId: newProjectSubmissionId,
      });
    }
  }
}

export async function getAllProjectSubmissions() {
  const submissions = await db
    .select({
      id: projectSubmissions.id,
      userId: projectSubmissions.userId,
      projectTitle: projectSubmissions.projectTitle,
      courseId: projectSubmissions.courseId,
      courseName: coursesTable.name,
      images: projectSubmissions.images,
      status: projectSubmissions.status,
      teacherFeedback: projectSubmissions.teacherFeedback,
      createdAt: projectSubmissions.createdAt,
      updatedAt: projectSubmissions.updatedAt,
      studentName: usersTable.firstName,
      studentEmail: usersTable.email,
    })
    .from(projectSubmissions)
    .innerJoin(coursesTable, eq(projectSubmissions.courseId, coursesTable.id))
    .innerJoin(usersTable, eq(projectSubmissions.userId, usersTable.id))
    .orderBy(projectSubmissions.createdAt);
  
  return submissions;
}

export async function updateProjectSubmission(id: number, data: Partial<{
  status?: string,
  teacherFeedback?: string
}>) {
  const submission = await db
    .update(projectSubmissions)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(projectSubmissions.id, id))
    .returning();

  // If status changed to approved, check for badges to award
  if (data.status === "approved" && submission[0]?.userId) {
    await checkAndAwardBadges(submission[0].userId, id);
  }
  
  return submission[0];
}

export async function createBadge(data: {
  name: string,
  description: string,
  image?: string,
  type: string,
  requirementType: string,
  requirementValue: number,
  courseId?: number,
  order?: number
}) {
  const badge = await db.insert(badgesTable).values({
    ...data,
    order: data.order || 0
  }).returning();
  
  return badge[0];
}

export async function updateBadge(id: number, data: Partial<{
  name?: string,
  description?: string,
  image?: string,
  type?: string,
  requirementType?: string,
  requirementValue?: number,
  courseId?: number,
  order?: number
}>) {
  const badge = await db.update(badgesTable).set({
    ...data,
    updatedAt: new Date()
  }).where(eq(badgesTable.id, id)).returning();
  
  return badge[0];
}

export async function deleteBadge(id: number) {
  await db.delete(badgesTable).where(eq(badgesTable.id, id));
  return true;
}
