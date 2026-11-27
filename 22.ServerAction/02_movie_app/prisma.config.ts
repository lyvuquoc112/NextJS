import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import { defineConfig as sqliteConfig } from "@prisma/orm-sqlite/config";

export default definePrismaConfig({
  orm: sqliteConfig({
    contract: "./src/prisma/contract.ts",
    output: "./src/prisma",
    db: {
      connection: process.env["DATABASE_URL"]!,
    },
  }),
});
