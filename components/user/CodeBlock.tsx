"use client";

import { useState } from "react";
import { Copy, Check, Download, ExternalLink, ChevronDown, ChevronUp, FileCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CodeBlockProps {
  title?: string;
  code: string;
  language?: string;
}

export default function CodeBlock({ title, code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const lineCount = code.split("\n").length;
  const isLongCode = lineCount > 15;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Code copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy code");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = title || `code-snippet.${language || "txt"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("File download started");
  };

  const handleViewRaw = () => {
    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.document.write(`<pre style="word-wrap: break-word; white-space: pre-wrap;">${code}</pre>`);
      newWindow.document.close();
    }
  };

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-[#0d1117] shadow-sm my-6">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-gray-800">
        <div className="flex items-center gap-2 overflow-hidden">
          <FileCode className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="text-xs font-medium text-gray-300 truncate">
            {title || (language ? `source.${language}` : "code-snippet")}
          </span>
          {language && (
            <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded uppercase tracking-wider border border-blue-400/20">
              {language}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={handleDownload}
            title="Download file"
          >
            <Download className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={handleViewRaw}
            title="View raw"
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Code Area */}
      <div 
        className={`relative overflow-hidden transition-all duration-300 ease-in-out ${
          isLongCode && !isExpanded ? "max-h-[400px]" : "max-h-none"
        }`}
      >
        <pre className="p-4 text-sm font-mono text-gray-300 bg-[#0d1117] leading-relaxed overflow-x-auto">
          <code>{code}</code>
        </pre>
        
        {isLongCode && !isExpanded && (
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0d1117] to-transparent pointer-events-none" />
        )}
      </div>

      {/* Expand/Collapse Footer */}
      {isLongCode && (
        <Button
          variant="ghost"
          className="w-full h-10 bg-[#161b22] hover:bg-gray-800 border-t border-gray-800 rounded-none text-gray-400 hover:text-white text-xs font-medium gap-2"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="h-4 w-4" />
              Collapse Code
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" />
              Expand Code ({lineCount} lines)
            </>
          )}
        </Button>
      )}
    </div>
  );
}
