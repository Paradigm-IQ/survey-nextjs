import { notFound } from "next/navigation";
import { submitResponseAction } from "@/app/actions";
import { getSurvey } from "@/db/queries";

export default async function TakeSurveyPage({ params }: PageProps<"/surveys/[id]">) {
  const { id } = await params;
  const survey = await getSurvey(Number(id));
  if (!survey) notFound();

  const submit = submitResponseAction.bind(null, survey.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{survey.title}</h1>
        {survey.description && <p className="text-zinc-500">{survey.description}</p>}
      </div>
      <form action={submit} className="space-y-4 rounded border bg-white p-6">
        {/* TODO: render an input per question based on its type */}
        <div className="rounded border border-dashed p-4 text-sm text-zinc-500">
          TODO: render questions
        </div>
        <button className="rounded bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700">
          Submit
        </button>
      </form>
    </div>
  );
}
