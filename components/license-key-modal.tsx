"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateLicenseKey, saveLicenseKey, hasValidLicense } from "@/lib/license-key";
import { CheckCircle2, XCircle, Key } from "lucide-react";

interface LicenseKeyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function LicenseKeyModal({ open, onOpenChange, onSuccess }: LicenseKeyModalProps) {
  const [licenseKey, setLicenseKey] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate validation delay
    setTimeout(() => {
      const trimmedKey = licenseKey.trim().toUpperCase();
      
      if (trimmedKey.length !== 12) {
        setError("License key must be exactly 12 characters");
        setIsLoading(false);
        return;
      }

      if (!validateLicenseKey(trimmedKey)) {
        setError("Invalid license key. Please check and try again.");
        setIsLoading(false);
        return;
      }

      // Save valid license key
      saveLicenseKey(trimmedKey);
      setSuccess(true);
      setIsLoading(false);
      
      // Close modal after success
      setTimeout(() => {
        onOpenChange(false);
        setSuccess(false);
        setLicenseKey("");
        onSuccess?.();
      }, 1500);
    }, 500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    // Only allow alphanumeric characters and limit to 12
    const filtered = value.replace(/[^A-Z0-9]/g, "").slice(0, 12);
    setLicenseKey(filtered);
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Key className="w-5 h-5 text-blue-600" />
            Enter License Key
          </DialogTitle>
          <DialogDescription>
            Enter your 12-character license key to unlock premium video content
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <label htmlFor="licenseKey" className="text-sm font-medium text-gray-700">
              License Key
            </label>
            <Input
              id="licenseKey"
              type="text"
              value={licenseKey}
              onChange={handleInputChange}
              placeholder="XXXXXXXXXXXX"
              maxLength={12}
              className="text-center text-lg tracking-widest font-mono uppercase"
              disabled={isLoading || success}
              autoFocus
            />
            <p className="text-xs text-gray-500">
              Enter exactly 12 alphanumeric characters
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              <XCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-3 rounded-lg">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              License key validated successfully!
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading || success}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={licenseKey.length !== 12 || isLoading || success}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isLoading ? "Validating..." : success ? "Success!" : "Submit"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
