"use client";

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

interface TiptapEditorProps {
  id?: string;
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}

export default function TiptapEditor({
  id,
  content,
  onChange,
  placeholder,
  ariaLabel,
}: TiptapEditorProps) {
  return (
    <SimpleEditor
      id={id}
      content={content}
      onChange={onChange}
      placeholder={placeholder}
      ariaLabel={ariaLabel}
    />
  );
}
