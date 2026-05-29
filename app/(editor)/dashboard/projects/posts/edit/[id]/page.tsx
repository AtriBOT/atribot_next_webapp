import { getProjectById } from "../../../_actions";
import CreateProjectForm from "../../new/CreateProjectForm";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const result = await getProjectById(parseInt(params.id));

  if (!result.success || !result.data) {
    notFound();
  }

  return <CreateProjectForm initialData={result.data} isEditing />;
}
