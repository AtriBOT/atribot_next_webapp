
import { Card, CardContent } from "@/components/ui/card";
import { Student } from "@/lib/demo-data";

interface StudentCardProps {
  student: Student;
}

export default function StudentCard({ student }: StudentCardProps) {
  return (
    <Card className="rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
      <CardContent className="p-6 flex flex-col items-center space-y-4">
        <img
          src={student.profilePicture}
          alt={student.name}
          className="w-24 h-24 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800">{student.name}</h3>
          <p className="text-sm text-blue-600 font-semibold">Level {student.currentLevel}</p>
        </div>
      </CardContent>
    </Card>
  );
}
