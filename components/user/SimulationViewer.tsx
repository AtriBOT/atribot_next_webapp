"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Maximize,
  Minimize,
} from "lucide-react";

interface SimulationViewerProps {
  href: string;
  name: string;
  isLocalSimulationFile: boolean;
}

const CONTROLS_HIDE_DELAY = 3000;

const pillBase =
  "inline-flex cursor-pointer items-center gap-2 rounded-full p-2.5 text-sm font-medium transition-colors sm:px-4 sm:py-2";
const pillLight = `${pillBase} bg-gray-100 text-gray-800 hover:bg-gray-200`;
const pillDark = `${pillBase} bg-white/15 text-white hover:bg-white/30 backdrop-blur-sm`;
const pillLabel = "hidden sm:inline";

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

export function SimulationViewer({
  href,
  name,
  isLocalSimulationFile,
}: SimulationViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [showEmbed, setShowEmbed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [absoluteUrl, setAbsoluteUrl] = useState(href);

  // Resolve the absolute URL used in the embed code / direct link.
  useEffect(() => {
    try {
      setAbsoluteUrl(new URL(href, window.location.origin).toString());
    } catch {
      setAbsoluteUrl(href);
    }
  }, [href]);

  // Track whether OUR container is the fullscreen element (handles Esc exit too).
  useEffect(() => {
    const onChange = () => {
      const element =
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        null;
      setIsFullscreen(element === containerRef.current);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener(
      "webkitfullscreenchange",
      onChange as EventListener
    );
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        onChange as EventListener
      );
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const element = containerRef.current as any;
    if (!element) return;
    try {
      if (document.fullscreenElement || (document as any).webkitFullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else (document as any).webkitExitFullscreen?.();
      } else if (element.requestFullscreen) {
        await element.requestFullscreen();
      } else {
        element.webkitRequestFullscreen?.();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  }, []);

  // Auto-hide the overlay controls while fullscreen (YouTube style).
  useEffect(() => {
    if (!isFullscreen) {
      if (hideTimer.current) clearTimeout(hideTimer.current);
      setControlsVisible(true);
      return;
    }

    const reveal = () => {
      setControlsVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(
        () => setControlsVisible(false),
        CONTROLS_HIDE_DELAY
      );
    };

    reveal();
    document.addEventListener("mousemove", reveal);
    document.addEventListener("touchstart", reveal);
    document.addEventListener("keydown", reveal);
    return () => {
      document.removeEventListener("mousemove", reveal);
      document.removeEventListener("touchstart", reveal);
      document.removeEventListener("keydown", reveal);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [isFullscreen]);

  const embedCode = `<iframe src="${absoluteUrl}" title="${escapeAttr(
    name
  )}" width="100%" height="600" style="border:0;border-radius:12px" allow="fullscreen; pointer-lock" allowfullscreen loading="lazy"></iframe>`;

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const overlayVisible = isFullscreen && controlsVisible;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Player */}
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden bg-black"
      >
        <iframe
          src={href}
          title={`${name} interactive simulation`}
          sandbox={`allow-scripts allow-forms allow-pointer-lock${
            isLocalSimulationFile ? " allow-same-origin" : ""
          }`}
          allow="fullscreen; pointer-lock"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />

        {/* Fullscreen bottom overlay — replaces the action row while fullscreen */}
        <div
          className={`absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pb-4 pt-14 transition-opacity duration-300 ${
            overlayVisible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className={pillDark}
              onClick={toggleFullscreen}
              title="Exit fullscreen"
              aria-label="Exit fullscreen"
            >
              <Minimize className="h-4 w-4" />
              <span className={pillLabel}>Exit Fullscreen</span>
            </button>
            <a
              href={href}
              download
              className={pillDark}
              title="Download simulation HTML"
              aria-label="Download simulation HTML"
            >
              <Download className="h-4 w-4" />
              <span className={pillLabel}>Download</span>
            </a>
            <button
              type="button"
              className={pillDark}
              onClick={handleCopyEmbed}
              title="Copy iframe embed code"
              aria-label="Copy iframe embed code"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Code2 className="h-4 w-4" />
              )}
              <span className={pillLabel}>
                {copied ? "Copied" : "Embed code"}
              </span>
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={pillDark}
              title="Open in new tab"
              aria-label="Open in new tab"
            >
              <ExternalLink className="h-4 w-4" />
              <span className={pillLabel}>Open in new tab</span>
            </a>
          </div>
        </div>
      </div>

      {/* YouTube-style action row, attached right below the player */}
      {!isFullscreen && (
        <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 bg-white px-3 py-2.5">
          <button
            type="button"
            className={pillLight}
            onClick={toggleFullscreen}
            title="Fullscreen"
            aria-label="Fullscreen"
          >
            <Maximize className="h-4 w-4" />
            <span className={pillLabel}>Fullscreen</span>
          </button>
          <a
            href={href}
            download
            className={pillLight}
            title="Download simulation HTML"
            aria-label="Download simulation HTML"
          >
            <Download className="h-4 w-4" />
            <span className={pillLabel}>Download HTML</span>
          </a>
          <button
            type="button"
            className={pillLight}
            onClick={() => setShowEmbed((value) => !value)}
            aria-expanded={showEmbed}
            title="Embed code"
            aria-label="Embed code"
          >
            <Code2 className="h-4 w-4" />
            <span className={pillLabel}>Embed code</span>
          </button>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={pillLight}
            title="Open in new tab"
            aria-label="Open in new tab"
          >
            <ExternalLink className="h-4 w-4" />
            <span className={pillLabel}>Open in new tab</span>
          </a>
        </div>
      )}

      {/* Embed code + direct link */}
      {showEmbed && !isFullscreen && (
        <div className="border-t border-gray-200 bg-gray-50 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
              Iframe embed code
            </span>
            <button
              type="button"
              className={pillLight}
              onClick={handleCopyEmbed}
              aria-label="Copy embed code"
              title="Copy embed code"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span className={pillLabel}>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-gray-200 bg-white p-3 text-xs text-gray-700">
            <code>{embedCode}</code>
          </pre>
          <p className="mt-2 break-all text-xs text-gray-500">
            Direct link:{" "}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-purple-600 hover:underline"
            >
              {absoluteUrl}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
