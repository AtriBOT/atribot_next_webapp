import CourseCard from "../components/course-card";
import ProjectCard from "../components/project-card";
import BadgeCard from "../components/badge-card";
import { courses, projects, badges, student } from "@/lib/demo-data";

export default function Dashboard() {
  const activeCourse = courses.find(c => c.isActivated);
  const recentBadges = badges.filter(b => b.isUnlocked).slice(0, 3);
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Hi, {student.name} 👋
        </h1>
        <p className="text-gray-600">Ready to continue learning today?</p>
      </div>

      {activeCourse && (
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Active Course</h2>
          <CourseCard course={activeCourse} />
        </section>
      )}

      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Badges</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {recentBadges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </div>
      </section>
    </div>
  );
}