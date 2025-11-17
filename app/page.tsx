
import { db } from "@/database/drizzle";
import { SeedButton } from "./seed-button";
import { ResetButton } from "./reset-button";

export default async function Home() {

  const users = await db.query.ids.findMany();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex gap-6 min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex gap-4 w-full">
          <SeedButton />
          <ResetButton />
        </div>
        <pre>
          {JSON.stringify(users, null, 2)}
        </pre>
      </main>
    </div>
  );
}
