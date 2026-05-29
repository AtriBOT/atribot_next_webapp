import { getProjectById } from "../../../_actions";
import CreateProjectForm from "../../new/CreateProjectForm";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const result = await getProjectById(parseInt(resolvedParams.id));

  if (!result.success || !result.data) {
    notFound();
  }

  return <CreateProjectForm initialData={result.data} isEditing />;
}
