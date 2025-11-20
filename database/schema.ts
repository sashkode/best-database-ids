import { mysqlTable } from "drizzle-orm/mysql-core";
import { resourceId } from "./resource-id";

/**
 * This is just a simple example using the resourceId custom type to create a primary key column using it.
 */
export const ids = mysqlTable("id", {
  id: resourceId("test", "id").primaryKey(),
});
