"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const { openSignIn, user } = useClerk();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setAuthError(false);

    if (!user) {
      setAuthError(true);
      return;
    }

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
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    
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
      <DialogContent className="sm:max-w-md rounded-xl border-gray-100 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-gray-900 tracking-tight">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Key className="w-5 h-5 text-blue-600" />
            </div>
            Activate Your Kit
          </DialogTitle>
          <DialogDescription className="text-gray-500 font-medium">
            Enter your 16-character license key to unlock premium content for this course.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-0">
          {!user ? (
            <div className="flex flex-col gap-6 bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100 items-center text-center mt-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-100 flex items-center justify-center text-blue-600 mb-2 shadow-sm">
                <Key className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-gray-900 font-extrabold text-2xl tracking-tight">Sign in Required</h3>
                <p className="text-gray-500 font-medium leading-relaxed">
                  Please sign in to activate your license key and unlock premium course content.
                </p>
              </div>
              <Button 
                type="button"
                variant="blue"
                onClick={() => openSignIn({ 
                  afterSignInUrl: window.location.href + (window.location.search ? '&' : '?') + 'activate=true',
                  afterSignUpUrl: window.location.href + (window.location.search ? '&' : '?') + 'activate=true'
                })}
               
              >
                Sign In to Activate
              </Button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-gray-400 hover:text-gray-600 text-xs font-black uppercase tracking-widest transition-colors"
              >
                Maybe Later
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <Label htmlFor="licenseKey" className="text-xs font-black text-gray-600 uppercase tracking-widest ml-1">
                  License Key
                </Label>
                <div className="relative group">
                  <Input
                    id="licenseKey"
                    type="text"
                    value={licenseKey}
                    onChange={handleInputChange}
                    placeholder="XXXX-XXXX-XXXX-XXXX"
                    maxLength={19}
                    className="text-center text-xl h-14 tracking-[0.2em] font-mono uppercase bg-gray-50 border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-600/10 transition-all placeholder:text-gray-400 font-bold"
                    disabled={isLoading || success}
                    autoFocus
                  />
                </div>
                <p className="text-[10px]  text-gray-600 uppercase tracking-widest ml-1 ">
                  You can find the key inside your Atribot Kit box.
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-3 text-red-600 text-sm font-bold bg-red-50 p-4 rounded-2xl border border-red-100">
                  <XCircle className="w-5 h-5 flex-shrink-0" />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-3 text-green-600 text-sm font-bold bg-green-50 p-4 rounded-2xl border border-green-100">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  License validated successfully!
                </div>
              )}

              <div className="flex gap-4 pt-2">
                <Button
                  type="button"
                  variant="blueOutline"
                  className="w-full"
                  onClick={() => onOpenChange(false)}
                  disabled={isLoading || success}
                >
                  Cancel
                </Button>
                <Button
                  variant="blue"
                  type="submit"
                  disabled={licenseKey.length !== 19 || isLoading || success}
                  className="w-full"
                >
                  {isLoading ? "Activating..." : success ? "Success!" : "Activate"}
                </Button>
              </div>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
