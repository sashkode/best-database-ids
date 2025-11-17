"use server";

import { resetDB, seedDB } from "@/database/seed";
import { revalidatePath } from "next/cache";

export const seedDatabase = async () => {
  await seedDB();
  revalidatePath("/");
};

export const resetDatabase = async () => {
  await resetDB();
  revalidatePath("/");
};
