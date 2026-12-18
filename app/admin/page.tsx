import type { Metadata } from "next";

import { LoginForm } from "@/components/admin/LoginForm";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { isAdmin } from "@/lib/admin-auth";
import { readProjectRecords } from "@/lib/projects-store";

export const metadata: Metadata = {
  title: "Yönetim",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <LoginForm />;
  const projects = await readProjectRecords();
  return <ProjectEditor initial={projects} />;
}
