"use client";

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

interface TiptapEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

export default function TiptapEditor({
  content,
  onChange,
  placeholder,
}: TiptapEditorProps) {
  return (
    <SimpleEditor
      content={content}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
}
