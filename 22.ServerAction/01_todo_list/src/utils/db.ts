import { resolve } from "node:path";
import { PrismaClient } from "../generated/prisma/client";

const databaseUrl = `file:${resolve(process.cwd(), "prisma", "app.db").replace(/\\/g, "/")}`;

export const db = new PrismaClient({ datasourceUrl: databaseUrl });
