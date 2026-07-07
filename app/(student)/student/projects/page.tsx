
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projectSubmissions } from "@/lib/demo-data";
import { Eye, Calendar, BookOpen, User } from "lucide-react";

export default function Projects() {
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "needsChanges":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "pending":
        return "Pending Review";
      case "needsChanges":
        return "Needs Changes";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Projects</h1>
        <p className="text-gray-600">View and manage your project submissions</p>
      </div>

      <div className="space-y-6">
        {projectSubmissions.map((submission) => (
          <Card
            key={submission.id}
            className="rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/4">
                  <img
                    src={submission.projectImage}
                    alt={submission.projectName}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                </div>
                <div className="md:w-3/4 flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {submission.projectName}
                      </h3>
                      <p className="text-gray-600 flex items-center gap-2">
                        <BookOpen size={16} />
                        {submission.courseName}
                      </p>
                    </div>
                    <Badge className={`${getStatusBadgeClass(submission.status)}`}>
                      {getStatusText(submission.status)}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-sm flex items-center gap-2">
                        <Calendar size={14} />
                        Submission Date
                      </p>
                      <p className="font-medium">{submission.submissionDate}</p>
                    </div>
                  </div>
                  {submission.teacherFeedback && (
                    <div>
                      <p className="text-gray-500 text-sm flex items-center gap-2">
                        <User size={14} />
                        Teacher Feedback
                      </p>
                      <p className="font-medium mt-1">{submission.teacherFeedback}</p>
                    </div>
                  )}
                  <div className="flex justify-end">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Eye size={16} className="mr-2" />
                      View Project
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
