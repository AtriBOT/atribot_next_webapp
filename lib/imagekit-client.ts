"use client";

import { upload } from "@imagekit/javascript";

const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;
const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;

export const uploadImage = async (
  file: File,
  onProgress?: (event: { progress: number }) => void
): Promise<string> => {
  if (!urlEndpoint || !publicKey) {
    throw new Error("ImageKit environment variables are missing");
  }

  try {
    // 1. Fetch authentication parameters
    const authResponse = await fetch("/api/imagekit-auth");
    if (!authResponse.ok) {
      const errorData = await authResponse.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to fetch ImageKit auth parameters");
    }
    
    const { token, signature, expire } = await authResponse.json();

    // 2. Perform the upload with the retrieved parameters
    const res = await upload({
      file,
      fileName: file.name,
      publicKey,
      token,
      signature,
      expire,
      // @ts-ignore - types might be slightly off for onProgress
      onProgress: (progressEvent: ProgressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded / progressEvent.total) * 100);
          onProgress({ progress });
        }
      }
    });

    if (!res.url) {
      throw new Error("Upload succeeded but no URL was returned from ImageKit");
    }
    return res.url;
  } catch (error) {
    console.error("ImageKit upload error:", error);
    throw error;
  }
};
