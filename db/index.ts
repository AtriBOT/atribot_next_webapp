import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { kitsTable } from './schema';
import { eq } from 'drizzle-orm';

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle({ client: sql });

export async function getAllKits() {
  const kits = await db.select().from(kitsTable).orderBy(kitsTable.id);
  return kits;
}

export async function getKitBySlug(slug: string) {
  const kit = await db.select().from(kitsTable).where(eq(kitsTable.slug, slug));
  return kit[0];
}
