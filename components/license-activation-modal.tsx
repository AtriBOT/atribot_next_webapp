"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle, Key } from "lucide-react";
import { toast } from "sonner";
import { useClerk } from "@clerk/nextjs";

interface LicenseActivationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (courseId: number) => void;
}

export function LicenseActivationModal({ open, onOpenChange, onSuccess }: LicenseActivationModalProps) {
  const [licenseKey, setLicenseKey] = useState("");
  const [error, setError] = useState("");
  const [authError, setAuthError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { openSignIn } = useClerk();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setAuthError(false);
    setIsLoading(true);

    try {
      const trimmedKey = licenseKey.trim().toUpperCase();
      
      // Basic format check: XXXX-XXXX-XXXX-XXXX (19 chars including dashes)
      const keyPattern = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
      if (!keyPattern.test(trimmedKey)) {
        setError("Invalid format. Key should be XXXX-XXXX-XXXX-XXXX");
        setIsLoading(false);
        return;
      }

      const res = await fetch('/api/licenses/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: trimmedKey })
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        toast.success(data.message || "License activated successfully!");
        
        setTimeout(() => {
          onOpenChange(false);
          setSuccess(false);
          setLicenseKey("");
          onSuccess?.(data.courseId);
        }, 1500);
      } else {
        if (res.status === 401) {
          setAuthError(true);
          setIsLoading(false);
          return;
        }
        setError(data.error || "Failed to activate license key.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    
    // Auto-insert dashes
    let formatted = "";
    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += "-";
      }
      formatted += value[i];
    }
    
    setLicenseKey(formatted);
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Key className="w-5 h-5 text-blue-600" />
            Activate Your Kit
          </DialogTitle>
          <DialogDescription>
            Enter your 16-character license key to unlock premium content for this course.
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
              placeholder="XXXX-XXXX-XXXX-XXXX"
              maxLength={19}
              className="text-center text-lg tracking-widest font-mono uppercase"
              disabled={isLoading || success}
              autoFocus
            />
            <p className="text-xs text-gray-500">
              You can find the key inside your Atribot Kit box.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              <XCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {authError && (
            <div className="flex items-center justify-between gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                <span>Please sign in to activate your kit.</span>
              </div>
              <button 
                type="button"
                onClick={() => openSignIn()}
                className="text-blue-600 hover:text-blue-700 font-semibold underline underline-offset-2"
              >
                Sign In
              </button>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-3 rounded-lg">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              License validated successfully!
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
              disabled={licenseKey.length !== 19 || isLoading || success}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isLoading ? "Activating..." : success ? "Success!" : "Activate"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
