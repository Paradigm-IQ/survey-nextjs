import { notFound } from "next/navigation";
import { getSurvey } from "@/db/queries";

export default async function ResultsPage({ params }: PageProps<"/surveys/[id]/results">) {
  const { id } = await params;
  const survey = await getSurvey(Number(id));
  if (!survey) notFound();

  // TODO: const results = await getSurveyResults(survey.id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Results: {survey.title}</h1>
      {/* TODO: response count, per-question aggregates (distribution, average, free-text list) */}
      <div className="rounded border border-dashed bg-white p-4 text-sm text-zinc-500">
        TODO: results
      </div>
    </div>
  );
}
