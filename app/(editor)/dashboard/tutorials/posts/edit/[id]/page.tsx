"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getTutorialById } from "../../../_actions";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import CreateTutorialForm from "../../new/CreateTutorialForm";

export default function EditTutorialPage() {
  const params = useParams();
  const router = useRouter();
  const id = parseInt(params.id as string);
  const [tutorial, setTutorial] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTutorial() {
      const result = await getTutorialById(id);
      if (result.success) {
        setTutorial(result.data);
      } else {
        toast.error(result.error || "Failed to fetch tutorial");
        router.push("/dashboard/tutorials/posts");
      }
      setLoading(false);
    }
    fetchTutorial();
  }, [id, router]);

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!tutorial) return null;

  return <CreateTutorialForm initialData={tutorial} isEditing={true} />;
}
