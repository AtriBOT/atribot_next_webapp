"use client"

import { useState } from "react"
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor"

export default function Page() {
  const [content, setContent] = useState("<p>Hello World</p>")

  return (
    <div className="p-8">
      <SimpleEditor content={content} onChange={setContent} />
    </div>
  )
}
