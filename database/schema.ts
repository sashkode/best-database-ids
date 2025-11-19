import { mysqlTable } from "drizzle-orm/mysql-core";
import { resourceId } from "./resource-id";

export const ids = mysqlTable("id", {
  id: resourceId("test").primaryKey(),
});
