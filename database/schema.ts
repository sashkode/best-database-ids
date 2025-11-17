import { mysqlTable, serial } from "drizzle-orm/mysql-core";

export const ids = mysqlTable("id", {
  id: serial().primaryKey(),
});
