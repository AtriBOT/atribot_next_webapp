"use client"

import { forwardRef, useCallback, useState } from "react"

// --- Icons ---
import { ChevronDownIcon } from "@/components/tiptap-icons/chevron-down-icon"

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"
import { useTableDropdownMenu } from "./use-table-dropdown-menu"

// --- UI Primitives ---
import type { ButtonProps } from "@/components/tiptap-ui-primitive/button"
import { Button } from "@/components/tiptap-ui-primitive/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuSeparator,
} from "@/components/tiptap-ui-primitive/dropdown-menu"

export interface TableDropdownMenuProps extends Omit<ButtonProps, "type"> {
  editor?: any
  onOpenChange?: (isOpen: boolean) => void
  modal?: boolean
}

export const TableDropdownMenu = forwardRef<
  HTMLButtonElement,
  TableDropdownMenuProps
>(
  (
    {
      editor: providedEditor,
      onOpenChange,
      children,
      modal = true,
      ...buttonProps
    },
    ref
  ) => {
    const { editor } = useTiptapEditor(providedEditor)
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const {
      isVisible,
      isActive,
      Icon,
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
    } = useTableDropdownMenu({ editor })

    const handleOpenChange = useCallback(
      (open: boolean) => {
        if (!editor) return
        setIsOpen(open)
        onOpenChange?.(open)
      },
      [editor, onOpenChange]
    )

    if (!isVisible) {
      return null
    }

    return (
      <DropdownMenu modal={modal} open={isOpen} onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            data-active-state={isActive ? "on" : "off"}
            role="button"
            tabIndex={-1}
            aria-label="Table"
            aria-pressed={isActive}
            tooltip="Table"
            {...buttonProps}
            ref={ref}
          >
            {children ? (
              children
            ) : (
              <>
                <Icon className="tiptap-button-icon" />
                <ChevronDownIcon className="tiptap-button-dropdown-small" />
              </>
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-48">
          {!isActive ? (
            <DropdownMenuItem onClick={insertTable}>
              Insert Table (3x3)
            </DropdownMenuItem>
          ) : (
            <>
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={addRowBefore}>
                  Add Row Before
                </DropdownMenuItem>
                <DropdownMenuItem onClick={addRowAfter}>
                  Add Row After
                </DropdownMenuItem>
                <DropdownMenuItem onClick={deleteRow} className="text-red-600">
                  Delete Row
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={addColumnBefore}>
                  Add Column Before
                </DropdownMenuItem>
                <DropdownMenuItem onClick={addColumnAfter}>
                  Add Column After
                </DropdownMenuItem>
                <DropdownMenuItem onClick={deleteColumn} className="text-red-600">
                  Delete Column
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={mergeCells}>
                  Merge Cells
                </DropdownMenuItem>
                <DropdownMenuItem onClick={splitCell}>
                  Split Cell
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={toggleHeaderRow}>
                  Toggle Header Row
                </DropdownMenuItem>
                <DropdownMenuItem onClick={toggleHeaderColumn}>
                  Toggle Header Column
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={deleteTable} className="text-red-600">
                  Delete Table
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
)

TableDropdownMenu.displayName = "TableDropdownMenu"
