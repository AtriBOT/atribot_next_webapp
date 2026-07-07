
import StudentCard from "./student-card";
import StatCard from "./stat-card";
import { student, stats } from "@/lib/demo-data";
import { BookOpen, FolderOpen, Trophy } from "lucide-react";

export default function RightSidebar() {
  return (
    <div className="space-y-6">
      <StudentCard student={student} />
      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 text-lg">Quick Stats</h3>
        <StatCard
          value={stats.coursesCompleted}
          label="Courses Completed"
          icon={<BookOpen size={24} />}
        />
        <StatCard
          value={stats.projectsSubmitted}
          label="Projects Submitted"
          icon={<FolderOpen size={24} />}
        />
        <StatCard
          value={stats.badgesEarned}
          label="Badges Earned"
          icon={<Trophy size={24} />}
        />
      </div>
    </div>
  );
}