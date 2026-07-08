
import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";
import {
  User,
  BookOpen,
  Phone,
  IdCard,
  GraduationCap,
  AlertCircle,
} from "lucide-react";
import {
  getUserByClerkId,
  getStudentProfileByUserId,
  createStudentProfile,
} from "@/db";
import { stats } from "@/lib/demo-data";
import EditProfileForm from "../../components/EditProfileForm";

export default async function Profile() {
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

  const clerkUser = await currentUser();

  if (!clerkUser) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <p className="text-gray-600">Please sign in to view your profile.</p>
        </div>
      </div>
    );
  }

  // Get user from DB
  const user = await getUserByClerkId(clerkUser.id);

  if (!user) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <p className="text-gray-600">User not found. Please try again later.</p>
        </div>
      </div>
    );
  }

  // Get student profile
  let studentProfile = await getStudentProfileByUserId(user.id);

  // If no student profile exists, create one with default values
  if (!studentProfile) {
    studentProfile = await createStudentProfile({
      userId: user.id,
      studentId: `STU-${new Date().getFullYear()}-${user.id.toString().padStart(3, "0")}`,
      fullName: user.firstName || user.lastName || user.email || undefined,
    });
  }

  const fullName =
    studentProfile.fullName || "Not provided";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <p className="text-gray-600">Manage your personal information</p>
        </div>
        <EditProfileForm
          profile={studentProfile}
          isOnboarding={!studentProfile.onboardingComplete}
        />
      </div>

      {/* Onboarding Notice */}
      {!studentProfile.onboardingComplete && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-xl flex items-start gap-3">
          <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-yellow-800">Please Complete Onboarding</h3>
            <p className="text-yellow-700 text-sm mt-1">
              Fill in your complete profile information to get the most out of your learning experience!
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-col gap-8">
        <div className="w-full">
          <div className="flex flex-col items-center space-y-4 p-6 bg-gray-50 rounded-xl shadow-sm">
            {studentProfile.studentImageUrl ? (
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500 shadow-md">
                <Image
                  src={studentProfile.studentImageUrl}
                  alt={fullName}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-40 h-40 rounded-full bg-gray-200 border-4 border-blue-500 shadow-md flex items-center justify-center">
                <User className="h-16 w-16 text-gray-400" />
              </div>
            )}
            <h2 className="text-2xl font-bold text-gray-800">{fullName}</h2>
            <p className="text-gray-600 flex items-center gap-2">
              <IdCard size={16} />
              {studentProfile.studentId}
            </p>
          </div>
        </div>
        {/* Personal Information */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <User size={20} className="text-blue-600" />
            Student Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-500 text-sm">Full Name</p>
              <p className="font-medium text-gray-800">{studentProfile.fullName || "Not provided"}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Date of Birth</p>
              <p className="font-medium text-gray-800">{studentProfile.dateOfBirth || "Not provided"}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Age</p>
              <p className="font-medium text-gray-800">{studentProfile.dateOfBirth ? calculateAge(studentProfile.dateOfBirth) : "Not available"} years</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Gender</p>
              <p className="font-medium text-gray-800">{studentProfile.gender || "Not provided"}</p>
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
              <p className="font-medium text-gray-800">{studentProfile.class || "Not provided"}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">School Name</p>
              <p className="font-medium text-gray-800">{studentProfile.schoolName || "Not provided"}</p>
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
              <p className="text-gray-500 text-sm">Parent Name {studentProfile.parentRelationship ? `(${studentProfile.parentRelationship})` : ""}</p>
              <p className="font-medium text-gray-800">{studentProfile.parentName || "Not provided"}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Parent Mobile Number</p>
              <p className="font-medium text-gray-800">{studentProfile.parentMobileNumber || "Not provided"}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-gray-500 text-sm">Email Address</p>
              <p className="font-medium text-gray-800">{user.email}</p>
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
              <p className="font-medium text-gray-800">{studentProfile.studentId}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Joined On</p>
              <p className="font-medium text-gray-800">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Not available"}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Current Level</p>
              <p className="font-medium text-gray-800">Level {studentProfile.currentLevel}</p>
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
              <p className="text-2xl font-bold text-yellow-600">{studentProfile.currentLevel}</p>
              <p className="text-sm text-gray-600">Current Level</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
