
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/lib/demo-data";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-300">
      <div className="h-32 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-gray-800 mb-2">{project.name}</h3>
        <Badge
          className={`${
            project.submissionStatus === "approved"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {project.submissionStatus.charAt(0).toUpperCase() +
            project.submissionStatus.slice(1)}
        </Badge>
      </CardContent>
    </Card>
  );
}
