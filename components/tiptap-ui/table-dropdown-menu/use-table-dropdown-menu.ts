import { useCallback } from "react"
import type { Editor } from "@tiptap/react"
import { TableIcon } from "@/components/tiptap-icons/table-icon"

export interface UseTableDropdownMenuConfig {
  /**
   * The Tiptap editor instance
   */
  editor: Editor | null
}

export const useTableDropdownMenu = ({
  editor,
}: UseTableDropdownMenuConfig) => {
  const isVisible = !!editor
  const isActive = editor?.isActive("table") || false

  const insertTable = useCallback(() => {
    editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
  }, [editor])

  const addRowBefore = useCallback(() => {
    editor?.chain().focus().addRowBefore().run()
  }, [editor])

  const addRowAfter = useCallback(() => {
    editor?.chain().focus().addRowAfter().run()
  }, [editor])

  const deleteRow = useCallback(() => {
    editor?.chain().focus().deleteRow().run()
  }, [editor])

  const addColumnBefore = useCallback(() => {
    editor?.chain().focus().addColumnBefore().run()
  }, [editor])

  const addColumnAfter = useCallback(() => {
    editor?.chain().focus().addColumnAfter().run()
  }, [editor])

  const deleteColumn = useCallback(() => {
    editor?.chain().focus().deleteColumn().run()
  }, [editor])

  const deleteTable = useCallback(() => {
    editor?.chain().focus().deleteTable().run()
  }, [editor])

  const toggleHeaderRow = useCallback(() => {
    editor?.chain().focus().toggleHeaderRow().run()
  }, [editor])

  const toggleHeaderColumn = useCallback(() => {
    editor?.chain().focus().toggleHeaderColumn().run()
  }, [editor])

  const mergeCells = useCallback(() => {
    editor?.chain().focus().mergeCells().run()
  }, [editor])

  const splitCell = useCallback(() => {
    editor?.chain().focus().splitCell().run()
  }, [editor])

  return {
    isVisible,
    isActive,
    Icon: TableIcon,
    insertTable,
    addRowBefore,
    addRowAfter,
    deleteRow,
    addColumnBefore,
    addColumnAfter,
    deleteColumn,
    deleteTable,
    toggleHeaderRow,
    toggleHeaderColumn,
    mergeCells,
    splitCell,
  }
}
