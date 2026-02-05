import path from "node:path"
import { fileURLToPath } from "node:url";
import sqlite3 from "sqlite3"

const __dirname = "/workspaces/disneyapp-node-v01/backend/data"
const dbPath = path.resolve(__dirname, "disney.sqlite");
console.log("Database path:", dbPath);
export const Db = new sqlite3.Database(dbPath);