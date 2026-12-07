import { bigint, pgTable, serial, timestamp } from "drizzle-orm/pg-core";

export const dailyVisitor = pgTable("daily_visitor", {
  id: serial().notNull(),
  count: bigint({ mode: "number" }).default(0),
  day_start: timestamp().notNull().unique(),
});
