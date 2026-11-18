import { createSurveyAction } from "@/app/actions";

export default function NewSurveyPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">New survey</h1>
      <form action={createSurveyAction} className="space-y-4 rounded border bg-white p-6">
        <label className="block space-y-1">
          <span className="text-sm font-medium">Title</span>
          <input name="title" required className="w-full rounded border px-3 py-2" />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Description</span>
          <textarea name="description" rows={2} className="w-full rounded border px-3 py-2" />
        </label>

        {/* TODO: question builder — add/remove questions, choose question type */}
        <div className="rounded border border-dashed p-4 text-sm text-zinc-500">
          TODO: questions
        </div>

        <button className="rounded bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700">
          Create survey
        </button>
      </form>
    </div>
  );
}
