import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * Data model for the employee survey tool.
 *
 * After changing this file, run `npm run db:push` (also runs automatically
 * before `npm run dev`) to sync the SQLite schema.
 */

export const surveys = sqliteTable("surveys", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

// TODO: questions
//   - which survey it belongs to, prompt text, ordering
//   - question type? (e.g. rating 1-5, free text, multiple choice)
//   - multiple choice options — column (JSON) or separate table?

// TODO: responses
//   - one submission of a survey by one employee
//   - anonymous vs. identified? submitted timestamp?

// TODO: answers
//   - one row per (response, question) with the value

export type Survey = typeof surveys.$inferSelect;
export type NewSurvey = typeof surveys.$inferInsert;
