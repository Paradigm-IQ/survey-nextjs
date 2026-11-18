import Link from "next/link";
import { connection } from "next/server";
import { listSurveys } from "@/db/queries";

export default async function Home() {
  await connection(); // always read fresh from the DB
  const surveys = await listSurveys();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Surveys</h1>
      {surveys.length === 0 ? (
        <p className="text-zinc-500">
          No surveys yet. <Link href="/surveys/new" className="underline">Create one</Link>.
        </p>
      ) : (
        <ul className="divide-y rounded border bg-white">
          {surveys.map((s) => (
            <li key={s.id} className="flex items-center justify-between p-4">
              <div>
                <Link href={`/surveys/${s.id}`} className="font-medium hover:underline">
                  {s.title}
                </Link>
                {s.description && <p className="text-sm text-zinc-500">{s.description}</p>}
              </div>
              <Link href={`/surveys/${s.id}/results`} className="text-sm text-zinc-600 underline">
                Results
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
