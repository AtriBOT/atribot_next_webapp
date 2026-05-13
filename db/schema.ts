import { boolean, integer, pgTable, serial, text, timestamp, varchar, uuid, index } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  clerkId: varchar("clerk_id", { length: 255 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  firstName: varchar("first_name", { length: 255 }),
  lastName: varchar("last_name", { length: 255 }),
  imageUrl: varchar("image_url", { length: 500 }),
  role: varchar("role", { length: 50 }).default("user").notNull(), // 'user', 'admin', 'editor'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const licenseKeys = pgTable('license_keys', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  key: varchar('key', { length: 64 }).notNull().unique(),
  courseId: integer('course_id').notNull().references(() => coursesTable.id, { onDelete: 'cascade' }),
  used: boolean('used').default(false).notNull(),
  assignedUserId: varchar('assigned_user_id', { length: 128 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  activatedAt: timestamp('activated_at', { withTimezone: true }),
  deactivatedAt: timestamp('deactivated_at', { withTimezone: true }),
}, (table) => ({
  licenseKeysCourseIdx: index('license_keys_course_idx').on(table.courseId),
  licenseKeysAssignedIdx: index('license_keys_assigned_idx').on(table.assignedUserId),
}));

export const contactsTable = pgTable("contacts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
});

export const coursesTable = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  image: varchar("image", { length: 500 }),
  whatYouWillLearn: text("what_you_will_learn").array(),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const lessonsTable = pgTable("lessons", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id").notNull().references(() => coursesTable.id),
  order: integer("order").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  image: varchar("image", { length: 500 }).notNull(),
  duration: varchar("duration", { length: 20 }).notNull(),
  videoUrl: varchar("video_url", { length: 500 }),
  isPremium: boolean("is_premium").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const kitsTable = pgTable("kits", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  images: text("images").array().notNull(),
  price: integer("price").notNull(),
  offerPrice: integer("offer_price"),
  components: text("components").array(),
    testimonials: text("testimonials").array(),
  faqs: text("faqs").array(),
  order: integer("order").notNull().default(0),
  courseId: integer("course_id").references(() => coursesTable.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});