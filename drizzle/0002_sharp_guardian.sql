ALTER TABLE "student_profiles" ADD COLUMN "full_name" varchar(255);--> statement-breakpoint
ALTER TABLE "student_profiles" DROP COLUMN "first_name";--> statement-breakpoint
ALTER TABLE "student_profiles" DROP COLUMN "surname";