import { reset, seed } from "drizzle-seed";
import { db } from "./drizzle";
import { ids } from "./schema";

export const seedDB = async () => {
  await seed(db, { ids });
};

export const resetDB = async () => {
  await reset(db, { ids });
};
