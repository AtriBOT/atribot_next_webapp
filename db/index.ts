import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { kitsTable, coursesTable } from './schema';
import { eq, sql } from 'drizzle-orm';

const connectionString = neon(process.env.DATABASE_URL!);
export const db = drizzle({ client: connectionString });

export async function getAllKits() {
  const kits = await db.select().from(kitsTable).orderBy(kitsTable.id);
  return kits;
}

export async function getKitBySlug(slug: string) {
  const kits = await db.select({
    id: kitsTable.id,
    slug: kitsTable.slug,
    name: kitsTable.name,
    description: kitsTable.description,
    images: kitsTable.images,
    price: kitsTable.price,
    offerPrice: kitsTable.offerPrice,
    badges: sql`null`.as('badges'), // Database doesn't have badges field yet
    components: kitsTable.components,
    learningOutcomes: kitsTable.learningOutcomes,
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
  return kits[0];
}
