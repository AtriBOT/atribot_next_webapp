
import { Button } from "@/components/ui/button";
import { student, stats } from "@/lib/demo-data";
import { Calendar, User, BookOpen, School, Mail, Phone, IdCard, Award, GraduationCap } from "lucide-react";

export default function Profile() {
  // Calculate age from date of birth (as a backup/confirmation)
  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <p className="text-gray-600">Manage your personal information</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">Edit Profile</Button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8">
      

        {/* Right Column - All Information Sections */}
        <div className="lg:w-2/3 space-y-8">
          {/* Personal Information */}
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <User size={20} className="text-blue-600" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Full Name</p>
                <p className="font-medium text-gray-800">{student.name}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Date of Birth</p>
                <p className="font-medium text-gray-800">{student.dateOfBirth}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Age</p>
                <p className="font-medium text-gray-800">{calculateAge(student.dateOfBirth)} years</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Gender</p>
                <p className="font-medium text-gray-800">{student.gender}</p>
              </div>
            </div>
          </section>

          {/* Academic Information */}
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <GraduationCap size={20} className="text-blue-600" />
              Academic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Class / Grade</p>
                <p className="font-medium text-gray-800">{student.class}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">School Name</p>
                <p className="font-medium text-gray-800">{student.schoolName}</p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Phone size={20} className="text-blue-600" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Parent Name ({student.parentRelationship})</p>
                <p className="font-medium text-gray-800">{student.parentName}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Parent Mobile Number</p>
                <p className="font-medium text-gray-800">{student.parentMobileNumber}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-gray-500 text-sm">Email Address</p>
                <p className="font-medium text-gray-800">{student.email}</p>
              </div>
            </div>
          </section>

          {/* Learning Information */}
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <BookOpen size={20} className="text-blue-600" />
              Learning Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Student ID</p>
                <p className="font-medium text-gray-800">{student.studentId}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Joined On</p>
                <p className="font-medium text-gray-800">{student.joinedDate}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Current Level</p>
                <p className="font-medium text-gray-800">Level {student.currentLevel}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="p-4 bg-blue-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.activatedCourses}</p>
                <p className="text-sm text-gray-600">Active Courses</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-green-600">{stats.coursesCompleted}</p>
                <p className="text-sm text-gray-600">Completed Courses</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-purple-600">{stats.badgesEarned}/{stats.totalBadges}</p>
                <p className="text-sm text-gray-600">Total Badges</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-yellow-600">{student.currentLevel}</p>
                <p className="text-sm text-gray-600">Current Level</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
