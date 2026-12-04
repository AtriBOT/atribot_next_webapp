import { boolean, integer, pgTable, serial, text, timestamp, varchar, uuid, index, uniqueIndex } from "drizzle-orm/pg-core";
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

export const studentProfilesTable = pgTable("student_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().unique().references(() => usersTable.id, { onDelete: "cascade" }),
  studentId: varchar("student_id", { length: 50 }).notNull().unique(),
  fullName: varchar("full_name", { length: 255 }),
  dateOfBirth: varchar("date_of_birth", { length: 20 }),
  gender: varchar("gender", { length: 20 }),
  class: varchar("class", { length: 20 }),
  schoolName: varchar("school_name", { length: 255 }),
  parentName: varchar("parent_name", { length: 255 }),
  parentRelationship: varchar("parent_relationship", { length: 50 }),
  parentMobileNumber: varchar("parent_mobile_number", { length: 20 }),
  purchasedProjects: text("purchased_projects"),
  studentImageUrl: varchar("student_image_url", { length: 500 }),
  currentLevel: integer("current_level").notNull().default(1),
  onboardingComplete: boolean("onboarding_complete").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const authorProfiles = pgTable("author_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().unique().references(() => usersTable.id, { onDelete: 'cascade' }),
  displayName: varchar("display_name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  avatar: varchar("avatar", { length: 512 }),
  bio: text("bio"),
  shortBio: text("short_bio"),
  website: varchar("website", { length: 512 }),
  twitter: varchar("twitter", { length: 255 }),
  linkedin: varchar("linkedin", { length: 255 }),
  github: varchar("github", { length: 255 }),
  youtube: varchar("youtube", { length: 255 }),
  featuredImage: varchar("featured_image", { length: 512 }),
  isPublic: boolean("is_public").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Posts Tables - Writing Helpers 
export const tableComponents = pgTable("table_components", { 
  id: serial("id").primaryKey(), 
  image: varchar("image", { length: 512 }), 
  name: varchar("name", { length: 255 }).notNull(), 
  postLink: varchar("post_link", { length: 512 }), 
  affiliateLink: varchar("affiliate_link", { length: 512 }), 
  createdAt: timestamp("created_at").defaultNow().notNull(), 
}); 

export const tableTools = pgTable("table_tools", { 
  id: serial("id").primaryKey(), 
  image: varchar("image", { length: 512 }), 
  name: varchar("name", { length: 255 }).notNull(), 
  affiliateLink: varchar("affiliate_link", { length: 512 }), 
  createdAt: timestamp("created_at").defaultNow().notNull(), 
}); 

export const tableSoftware = pgTable("table_software", { 
  id: serial("id").primaryKey(), 
  image: varchar("image", { length: 512 }), 
  name: varchar("name", { length: 255 }).notNull(), 
  link: varchar("link", { length: 512 }), 
  createdAt: timestamp("created_at").defaultNow().notNull(), 
});

export const categories = pgTable("categories", { 
  id: serial("id").primaryKey(), 
  name: varchar("name", { length: 255 }).notNull(), 
  slug: varchar("slug", { length: 255 }).notNull().unique(), 
  description: text("description"), 
  type: varchar("type", { length: 50 }).notNull().default("tutorial"), // component, tutorial, project, simulation 
  createdAt: timestamp("created_at").defaultNow().notNull(), 
}); 

export const tutorials = pgTable("tutorials", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"), 
  featuredImage: varchar("featured_image", { length: 512 }), 
  categoryId: integer("category_id").references(() => categories.id), 
  authorId: integer("author_id").references(() => usersTable.id), 
  published: boolean("published").default(false).notNull(), 
  introduction: text("introduction"), 
  componentsRequired: text("components_required"), 
  toolsRequired: text("tools_required"), 
  softwareRequired: text("software_required"), 
  stepByStep: text("step_by_step"),
  circuitDiagram: text("circuit_diagram"), 
  codeExplanation: text("code_explanation"), 
  createdAt: timestamp("created_at").defaultNow().notNull(), 
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"), 
  featuredImage: varchar("featured_image", { length: 512 }), 
  categoryId: integer("category_id").references(() => categories.id), 
  authorId: integer("author_id").references(() => usersTable.id), 
  published: boolean("published").default(false).notNull(), 
  introduction: text("introduction"), 
  componentsRequired: text("components_required"), 
  toolsRequired: text("tools_required"), 
  softwareRequired: text("software_required"), 
  knowledgeRequired: text("knowledge_required"), // JSON array of tutorial IDs
  stepByStep: text("step_by_step"),
  circuitDiagram: text("circuit_diagram"), 
  codeExplanation: text("code_explanation"), 
  youtubeVideo: varchar("youtube_video", { length: 500 }),
  isPaid: boolean("is_paid").default(false).notNull(),
  price: integer("price").default(0).notNull(),
  lockCircuitDiagram: boolean("lock_circuit_diagram").default(true).notNull(),
  lockSourceCode: boolean("lock_source_code").default(true).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isBest: boolean("is_best").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(), 
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projectPurchases = pgTable("project_purchases", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  buyerId: integer("buyer_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  razorpayOrderId: varchar("razorpay_order_id", { length: 255 }),
  razorpayPaymentId: varchar("razorpay_payment_id", { length: 255 }),
  razorpaySignature: varchar("razorpay_signature", { length: 255 }),
  amount: integer("amount").notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, paid, failed, refunded
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  projectPurchasesProjectIdx: index("project_purchases_project_idx").on(table.projectId),
  projectPurchasesBuyerIdx: index("project_purchases_buyer_idx").on(table.buyerId),
  projectPurchasesStatusIdx: index("project_purchases_status_idx").on(table.status),
  projectPurchasesCombinedIdx: index("project_purchases_combined_idx").on(table.projectId, table.buyerId, table.status),
}));

export const components = pgTable("components", { 
  id: serial("id").primaryKey(), 
  title: varchar("title", { length: 255 }).notNull(), 
  slug: varchar("slug", { length: 255 }).notNull().unique(), 
  excerpt: text("excerpt"), 
  content: text("content").default("").notNull(),
  featuredImage: varchar("featured_image", { length: 512 }), 
  categoryId: integer("category_id").references(() => categories.id), 
  authorId: integer("author_id").references(() => usersTable.id), 
  published: boolean("published").default(false).notNull(), 
  
  // New hardware specific fields 
  introduction: text("introduction"), 
  mainParts: text("main_parts"), 
  pinout: text("pinout"), 
  specifications: text("specifications"), 
  workingPrinciple: text("working_principle"), 
  advantageDisadvantage: text("advantage_disadvantage"), 
  applications: text("applications"), 

  // Links to other posts 
  tutorialId: integer("tutorial_id").references(() => tutorials.id), 
  projectId: integer("project_id").references(() => projects.id), 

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

export const simulations = pgTable("simulations", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  thumbnail: varchar("thumbnail", { length: 500 }),
  description: text("description"),
  images: text("images").array(),
  url: varchar("url", { length: 500 }),
  lessonId: integer("lesson_id").references(() => lessonsTable.id),
  categoryId: integer("category_id").references(() => categories.id),
  topics: text("topics").array(),
  learningGoals: text("learning_goals").array(),
  inclusiveFeatures: text("inclusive_features").array(),
  systemRequirements: text("system_requirements"),
  published: boolean("published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const simulationFilesTable = pgTable("simulation_files", {
  id: serial("id").primaryKey(),
  folder: varchar("folder", { length: 255 }).notNull().default(""),
  filename: varchar("filename", { length: 255 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  simulationFilesPathUnique: uniqueIndex("simulation_files_path_unique").on(table.folder, table.filename),
}));

export const projectSubmissions = pgTable("project_submissions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  projectTitle: varchar("project_title", { length: 255 }).notNull(),
  courseId: integer("course_id").notNull().references(() => coursesTable.id, { onDelete: "cascade" }),
  images: text("images").array().notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, approved, needsChanges
  teacherFeedback: text("teacher_feedback"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  projectSubmissionsUserIdx: index("project_submissions_user_idx").on(table.userId),
  projectSubmissionsCourseIdx: index("project_submissions_course_idx").on(table.courseId),
}));

export const badgesTable = pgTable("badges", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  image: varchar("image", { length: 500 }),
  type: varchar("type", { length: 50 }).default("project").notNull(), // project, course, etc.
  requirementType: varchar("requirement_type", { length: 50 }).notNull(), // project_count, approved_projects, etc.
  requirementValue: integer("requirement_value").notNull(), // e.g., 1 for first project
  courseId: integer("course_id").references(() => coursesTable.id, { onDelete: "cascade" }), // optional, if course-specific
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  badgesCourseIdx: index("badges_course_idx").on(table.courseId),
}));

export const userBadgesTable = pgTable("user_badges", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  badgeId: integer("badge_id").notNull().references(() => badgesTable.id, { onDelete: "cascade" }),
  projectSubmissionId: integer("project_submission_id").references(() => projectSubmissions.id, { onDelete: "cascade" }), // optional, if earned via a specific project
  earnedAt: timestamp("earned_at").defaultNow().notNull(),
}, (table) => ({
  userBadgesUserIdx: index("user_badges_user_idx").on(table.userId),
  userBadgesBadgeIdx: index("user_badges_badge_idx").on(table.badgeId),
}));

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
