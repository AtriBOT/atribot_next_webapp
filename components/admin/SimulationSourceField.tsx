"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FileCode2,
  FolderOpen,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  deleteSimulationFile,
  getSimulationFiles,
  saveSimulationFile,
} from "@/app/(admin)/admin/simulations/_file-actions";

interface SimulationSourceFieldProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

type SimFile = {
  id: number;
  folder: string;
  filename: string;
  updatedAt: string | Date;
};

function buildFileUrl(folder: string, filename: string): string {
  return folder
    ? `/simulations/files/${folder}/${filename}`
    : `/simulations/files/${filename}`;
}

export function SimulationSourceField({
  value,
  onChange,
  label = "Simulation URL",
}: SimulationSourceFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [files, setFiles] = useState<SimFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [folder, setFolder] = useState("simulations");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadFiles = useCallback(async () => {
    setIsLoading(true);
    const result = await getSimulationFiles();
    setIsLoading(false);
    if (result.success && result.data) {
      setFiles(result.data as SimFile[]);
    } else {
      toast.error(result.error || "Failed to load simulation files");
    }
  }, []);

  useEffect(() => {
    if (isOpen) void loadFiles();
  }, [isOpen, loadFiles]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!/\.html?$/i.test(file.name)) {
      toast.error("Please upload an .html file");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("Uploading simulation...");

    try {
      const content = await file.text();
      const result = await saveSimulationFile({
        folder,
        filename: file.name,
        content,
      });

      if (!result.success || !result.data) {
        throw new Error(result.error || "Upload failed");
      }

      onChange(result.data.url);
      toast.success("Simulation uploaded and URL set", { id: toastId });
      await loadFiles();
    } catch (error: any) {
      console.error("Simulation upload error:", error);
      toast.error(error?.message || "Failed to upload simulation", { id: toastId });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (file: SimFile) => {
    const confirmed = window.confirm(
      `Delete "${file.filename}"? Simulations using this file will stop working.`
    );
    if (!confirmed) return;

    const result = await deleteSimulationFile(file.id);
    if (result.success) {
      toast.success("File deleted");
      if (value === buildFileUrl(file.folder, file.filename)) {
        onChange("");
      }
      await loadFiles();
    } else {
      toast.error(result.error || "Failed to delete file");
    }
  };

  const folderOptions = Array.from(
    new Set(files.map((file) => file.folder).filter(Boolean))
  );

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="url">{label}</Label>
        <div className="flex gap-2">
          <Input
            id="url"
            name="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/simulations/files/led-lighting.html"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsOpen(true)}
          >
            <FolderOpen className="h-4 w-4" />
            <span className="ml-2 hidden sm:inline">Upload / Manage</span>
          </Button>
        </div>
        <p className="text-xs text-gray-500">
          Paste a URL, or upload a self-contained HTML file. Uploaded files are
          stored in the database and served from{" "}
          <code className="text-gray-600">/simulations/files/…</code>.
        </p>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[560px] max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Simulation Files</DialogTitle>
          </DialogHeader>

          {/* Upload section */}
          <div className="space-y-3 rounded-lg border border-gray-200 p-4">
            <p className="text-sm font-semibold text-gray-700">Upload HTML file</p>

            <div className="space-y-2">
              <Label htmlFor="sim-folder">Folder (optional — use / for nested)</Label>
              <Input
                id="sim-folder"
                list="sim-folder-options"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
                placeholder="simulations"
              />
              <datalist id="sim-folder-options">
                {folderOptions.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".html,.htm,text/html"
              className="hidden"
              onChange={handleUpload}
            />
            <Button
              type="button"
              variant="blue"
              className="w-full"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {isUploading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Upload className="mr-2 h-4 w-4" />
              )}
              {isUploading ? "Uploading..." : "Choose HTML file"}
            </Button>
          </div>

          {/* Existing files */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-700">
                Uploaded files
              </p>
              {isLoading && (
                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
              )}
            </div>

            {!isLoading && files.length === 0 && (
              <p className="text-sm text-gray-500">No files uploaded yet.</p>
            )}

            <div className="space-y-2">
              {files.map((file) => {
                const url = buildFileUrl(file.folder, file.filename);
                const isActive = value === url;
                return (
                  <div
                    key={file.id}
                    className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 ${
                      isActive ? "border-blue-400 bg-blue-50" : "border-gray-200"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate text-sm font-medium">
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                        {file.filename}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        /{file.folder || ""}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          onChange(url);
                          toast.success("URL set");
                        }}
                      >
                        Use
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        title="Delete file"
                        onClick={() => handleDelete(file)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
