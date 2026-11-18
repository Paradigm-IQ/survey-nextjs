"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSurvey, submitResponse } from "@/db/queries";

export async function createSurveyAction(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;

  // TODO: validation + error handling (return errors to the form?)
  if (!title) throw new Error("Title is required");

  // TODO: collect questions from the form
  const survey = await createSurvey({ title, description });

  revalidatePath("/");
  redirect(`/surveys/${survey.id}`);
}

export async function submitResponseAction(surveyId: number, formData: FormData) {
  // TODO: validate answers against the survey's questions
  await submitResponse(surveyId, Object.fromEntries(formData));
  redirect(`/surveys/${surveyId}/results`);
}
