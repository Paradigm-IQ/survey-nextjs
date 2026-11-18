import { desc, eq } from "drizzle-orm";
import { db } from ".";
import { surveys, type NewSurvey, type Survey } from "./schema";

/**
 * Data access layer. Pages and server actions should go through here
 * rather than calling `db` directly.
 */

export async function listSurveys(): Promise<Survey[]> {
  return db.select().from(surveys).orderBy(desc(surveys.createdAt));
}

export async function getSurvey(id: number): Promise<Survey | undefined> {
  // TODO: also load the survey's questions
  const [row] = await db.select().from(surveys).where(eq(surveys.id, id));
  return row;
}

export async function createSurvey(input: NewSurvey): Promise<Survey> {
  // TODO: accept and insert questions alongside the survey (transaction?)
  const [row] = await db.insert(surveys).values(input).returning();
  return row;
}

export async function submitResponse(
  surveyId: number,
  answers: Record<string, FormDataEntryValue>,
): Promise<void> {
  // TODO: persist a response + its answers
  void surveyId;
  void answers;
  throw new Error("TODO: submitResponse not implemented");
}

export async function getSurveyResults(surveyId: number): Promise<unknown> {
  // TODO: aggregate answers per question (counts, averages, free-text list...)
  void surveyId;
  throw new Error("TODO: getSurveyResults not implemented");
}
