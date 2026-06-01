"use client";

import React, { useState } from "react";
import { Image as IKImage } from "@imagekit/next";
import { uploadImage } from "@/lib/imagekit-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Upload, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function TestUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      setUploadedUrl(null);
      setProgress(0);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setIsUploading(true);
    setError(null);
    setProgress(0);

    try {
      const url = await uploadImage(file, ({ progress }) => {
        setProgress(progress);
      });
      setUploadedUrl(url);
      toast.success("Upload successful!");
    } catch (err: any) {
      console.error("Upload failed:", err);
      setError(err.message || "Failed to upload image");
      toast.error("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="container max-w-2xl py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">ImageKit Upload Test</h1>
        <p className="text-muted-foreground">
          Use this page to verify that your ImageKit integration is working correctly.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Image</CardTitle>
          <CardDescription>Select a local image to upload to ImageKit.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid w-full items-center gap-1.5">
            <Input
              id="picture"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={isUploading}
            />
          </div>

          {isUploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Uploading...
                </span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <Button 
            onClick={handleUpload} 
            disabled={!file || isUploading}
            className="w-full"
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload to ImageKit
              </>
            )}
          </Button>

          {error && (
            <div className="p-4 rounded-lg bg-destructive/10 text-destructive flex items-center gap-3">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {uploadedUrl && (
            <div className="space-y-4 pt-4 border-t">
              <div className="p-4 rounded-lg bg-green-500/10 text-green-600 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5" />
                <p className="text-sm font-medium">Image uploaded successfully!</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium">Preview (using IKImage):</p>
                <div className="relative aspect-video rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
                  <IKImage
                    src={uploadedUrl}
                    width={600}
                    height={400}
                    alt="Uploaded test image"
                    className="object-contain w-full h-full"
                    transformation={[{ quality: 80 }]}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">URL:</p>
                <code className="block p-2 rounded bg-muted text-[10px] break-all">
                  {uploadedUrl}
                </code>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
