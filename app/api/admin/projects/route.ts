import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { isAdmin } from "@/lib/admin-auth";
import { parseProjectRecords } from "@/lib/projects";
import { saveProjectRecords } from "@/lib/projects-store";

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Oturum gerekli." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "İstek okunamadı." }, { status: 400 });
  }

  const parsed = parseProjectRecords(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  await saveProjectRecords(parsed.projects);
  revalidatePath("/");
  return NextResponse.json({ ok: true, count: parsed.projects.length });
}
