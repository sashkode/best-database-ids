import { reset, seed } from "drizzle-seed";
import { db } from "./drizzle";
import { ids } from "./schema";
import { generateResourceId } from "./resource-id";

export const seedDB = async () => {
  await seed(db, { ids }).refine((funcs) => ({
    ids: {
      columns: {
        id: funcs.valuesFromArray({
          values: Array.from({ length: 10 }, () => generateResourceId("test")),
          isUnique: true,
        }),
      },
    },
  }));
};

export const resetDB = async () => {
  await reset(db, { ids });
};
