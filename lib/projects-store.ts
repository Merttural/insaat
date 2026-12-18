import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { connection } from "next/server";

import { parseProjectRecords, toProject, type Project, type ProjectRecord } from "@/lib/projects";

const filePath = path.join(process.cwd(), "data", "projects.json");

export async function readProjectRecords(): Promise<ProjectRecord[]> {
  await connection();
  const raw = await readFile(filePath, "utf8");
  const parsed = parseProjectRecords(JSON.parse(raw));
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.projects;
}

export async function getProjects(): Promise<Project[]> {
  const records = await readProjectRecords();
  return records.map(toProject);
}

export async function saveProjectRecords(projects: ProjectRecord[]): Promise<void> {
  await writeFile(filePath, `${JSON.stringify(projects, null, 2)}\n`, "utf8");
}
