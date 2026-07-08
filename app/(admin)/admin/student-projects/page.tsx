"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Loader2,
  Eye,
  Check,
  XCircle,
  User,
  Edit
} from "lucide-react";
import {
  getAllStudentProjectSubmissions,
  updateStudentProjectSubmission,
} from "../_actions";
import { toast } from "sonner";

export default function StudentProjectsPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editFormData, setEditFormData] = useState({
    status: "",
    teacherFeedback: ""
  });

  useEffect(() => {
    fetchSubmissions();
  }, []);

  async function fetchSubmissions() {
    setLoading(true);
    const result = await getAllStudentProjectSubmissions();
    if (result.success) {
      setSubmissions(result.data || []);
    } else {
      toast.error(result.error || "Failed to load submissions");
    }
    setLoading(false);
  }

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "needsChanges":
        return "bg-orange-100 text-orange-800";
      case "pending":
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  const handleOpenEditDialog = (submission: any) => {
    setSelectedSubmission(submission);
    setEditFormData({
      status: submission.status,
      teacherFeedback: submission.teacherFeedback || ""
    });
    setIsDialogOpen(true);
  };

  const handleSaveChanges = async () => {
    if (!selectedSubmission) return;
    setIsSaving(true);
    const result = await updateStudentProjectSubmission(selectedSubmission.id, editFormData);
    if (result.success) {
      toast.success("Submission updated successfully");
      setIsDialogOpen(false);
      await fetchSubmissions();
    } else {
      toast.error(result.error || "Failed to update submission");
    }
    setIsSaving(false);
  };

  const filteredSubmissions = submissions.filter(submission => 
    submission.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    submission.studentName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    submission.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Projects</h1>
          <p className="text-sm text-gray-500">Review and manage student project submissions</p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search by project title, student, or course..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      <div className="flex items-center justify-center">
                        <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                        <span className="ml-2">Loading submissions...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredSubmissions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                      No submissions found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSubmissions.map((submission) => (
                    <TableRow key={submission.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {submission.images && submission.images.length > 0 ? (
                            <img
                              src={submission.images[0]}
                              alt={submission.projectTitle}
                              className="h-12 w-12 rounded-md object-cover"
                            />
                          ) : (
                            <div className="h-12 w-12 rounded-md bg-gray-100 flex items-center justify-center">
                              <User className="h-6 w-6 text-gray-400" />
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-gray-900">{submission.projectTitle}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-gray-900">{submission.studentName || "Unknown"}</p>
                        <p className="text-xs text-gray-500">{submission.studentEmail}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-gray-900">{submission.courseName}</p>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeClass(submission.status)}>
                          {submission.status === "needsChanges" ? "Needs Changes" : submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {new Date(submission.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenEditDialog(submission)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Review Dialog */}
      {selectedSubmission && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Review Submission</DialogTitle>
              <DialogDescription>
                Review the student project and provide feedback.
              </DialogDescription>
            </DialogHeader>

            {/* Project Images */}
            {selectedSubmission.images && selectedSubmission.images.length > 0 && (
              <div className="space-y-4">
                <Label>Project Images</Label>
                <div className="grid grid-cols-3 gap-3">
                  {selectedSubmission.images.map((img: string, idx: number) => (
                    <div key={idx} className="relative aspect-square overflow-hidden rounded-md border">
                      <img src={img} alt={`Project image ${idx+1}`} className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <Label>Project Title</Label>
                <p className="font-medium text-gray-900 mt-1">{selectedSubmission.projectTitle}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={editFormData.status}
                  onValueChange={(value) => setEditFormData({ ...editFormData, status: value })}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending Review</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="needsChanges">Needs Changes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="feedback">Teacher Feedback</Label>
                <textarea
                  id="feedback"
                  className="flex min-h-[120px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Provide feedback to the student..."
                  value={editFormData.teacherFeedback}
                  onChange={(e) => setEditFormData({ ...editFormData, teacherFeedback: e.target.value })}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
                Cancel
              </Button>
              <Button
                onClick={handleSaveChanges}
                disabled={isSaving}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
