import { db } from ".";
import { surveys } from "./schema";

async function main() {
  await db.insert(surveys).values([
    {
      title: "Q4 Engagement Pulse",
      description: "A quick check-in on how the team is feeling.",
    },
  ]);
  // TODO: seed questions / responses once those tables exist
  console.log("Seeded.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
