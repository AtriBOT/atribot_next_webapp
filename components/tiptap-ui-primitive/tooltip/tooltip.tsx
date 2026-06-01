"use client"

import {
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useMemo,
  useRef,
  useState,
  version,
} from "react"
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  useMergeRefs,
  FloatingPortal,
  type Placement,
  type UseFloatingReturn,
  type ReferenceType,
  FloatingDelayGroup,
} from "@floating-ui/react"
import "@/components/tiptap-ui-primitive/tooltip/tooltip.scss"

interface TooltipProviderProps {
  children: React.ReactNode
  initialOpen?: boolean
  placement?: Placement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  delay?: number
  closeDelay?: number
  timeout?: number
  useDelayGroup?: boolean
}

interface TooltipTriggerProps extends Omit<
  React.HTMLProps<HTMLElement>,
  "ref"
> {
  asChild?: boolean
  children: React.ReactNode
}

interface TooltipContentProps extends Omit<
  React.HTMLProps<HTMLDivElement>,
  "ref"
> {
  children?: React.ReactNode
  portal?: boolean
  portalProps?: Omit<React.ComponentProps<typeof FloatingPortal>, "children">
}

interface TooltipContextValue extends UseFloatingReturn<ReferenceType> {
  open: boolean
  setOpen: (open: boolean) => void
  getReferenceProps: (
    userProps?: React.HTMLProps<HTMLElement>
  ) => Record<string, unknown>
  getFloatingProps: (
    userProps?: React.HTMLProps<HTMLDivElement>
  ) => Record<string, unknown>
}

function useTooltip({
  initialOpen = false,
  placement = "top",
  open: controlledOpen,
  onOpenChange: setControlledOpen,
  delay = 600,
  closeDelay = 0,
}: Omit<TooltipProviderProps, "children"> = {}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState<boolean>(initialOpen)

  const open = controlledOpen ?? uncontrolledOpen
  const setOpen = setControlledOpen ?? setUncontrolledOpen

  const middleware = useMemo(
    () => [
      offset(4),
      flip({
        crossAxis: placement.includes("-"),
        fallbackAxisSideDirection: "start",
        padding: 4,
      }),
      shift({ padding: 4 }),
    ],
    [placement]
  )

  const data = useFloating({
    placement,
    open,
    onOpenChange: setOpen,
    whileElementsMounted: autoUpdate,
    middleware,
  })

  const context = data.context

  const hoverOptions = useMemo(
    () => ({
      mouseOnly: true,
      move: false,
      restMs: delay,
      enabled: controlledOpen == null,
      delay: {
        close: closeDelay,
      },
    }),
    [delay, controlledOpen, closeDelay]
  )

  const focusOptions = useMemo(
    () => ({
      enabled: controlledOpen == null,
    }),
    [controlledOpen]
  )

  const roleOptions = useMemo(() => ({ role: "tooltip" as const }), [])

  const hover = useHover(context, hoverOptions)
  const focus = useFocus(context, focusOptions)
  const dismiss = useDismiss(context)
  const role = useRole(context, roleOptions)

  const interactionHooks = useMemo(
    () => [hover, focus, dismiss, role],
    [hover, focus, dismiss, role]
  )
  const interactions = useInteractions(interactionHooks)

  return useMemo(
    () => ({
      open,
      setOpen,
      getReferenceProps: interactions.getReferenceProps,
      getFloatingProps: interactions.getFloatingProps,
      refs: data.refs,
      elements: data.elements,
      floatingStyles: data.floatingStyles,
      update: data.update,
      ...data,
    }),
    [
      open,
      setOpen,
      interactions.getReferenceProps,
      interactions.getFloatingProps,
      data.refs,
      data.elements,
      data.floatingStyles,
      data.update,
    ]
  )
}

const TooltipContext = createContext<TooltipContextValue | null>(null)

function useTooltipContext() {
  const context = useContext(TooltipContext)

  if (context == null) {
    throw new Error("Tooltip components must be wrapped in <TooltipProvider />")
  }

  return context
}

export function Tooltip({ children, ...props }: TooltipProviderProps) {
  const tooltip = useTooltip(props)

  if (!props.useDelayGroup) {
    return (
      <TooltipContext.Provider value={tooltip}>
        {children}
      </TooltipContext.Provider>
    )
  }

  return (
    <FloatingDelayGroup
      delay={{ open: props.delay ?? 0, close: props.closeDelay ?? 0 }}
      timeoutMs={props.timeout}
    >
      <TooltipContext.Provider value={tooltip}>
        {children}
      </TooltipContext.Provider>
    </FloatingDelayGroup>
  )
}

export const TooltipTrigger = forwardRef<HTMLElement, TooltipTriggerProps>(
  function TooltipTrigger({ children, asChild = false, ...props }, propRef) {
    const context = useTooltipContext()
    const childrenRef = (asChild && isValidElement(children))
      ? parseInt(version, 10) >= 19
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (children as { props: { ref?: React.Ref<any> } }).props.ref
        : // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (children as any).ref
      : undefined

    const propRefRef = useRef(propRef)
    const childrenRefRef = useRef(childrenRef)

    propRefRef.current = propRef
    childrenRefRef.current = childrenRef

    const stableRef = useMemo(() => (node: HTMLElement | null) => {
      if (!node) {
        context.refs.setReference(null)
      } else if (context.elements.reference !== node) {
        context.refs.setReference(node)
      }
      
      const p = propRefRef.current
      if (typeof p === "function") p(node)
      else if (p) (p as any).current = node

      const c = childrenRefRef.current
      if (typeof c === "function") c(node)
      else if (c) (c as any).current = node
    }, [context.refs.setReference])

    const ref = useMergeRefs([stableRef])

    if (asChild && isValidElement(children)) {
      const dataAttributes = {
        "data-tooltip-state": context.open ? "open" : "closed",
      }

      return cloneElement(
        children,
        context.getReferenceProps({
          ...props,
          ...(typeof children.props === "object" ? children.props : {}),
          ...dataAttributes,
          ref,
        })
      )
    }

    return (
      <button
        data-tooltip-state={context.open ? "open" : "closed"}
        {...context.getReferenceProps({
          ...props,
          ref,
        })}
      >
        {children}
      </button>
    )
  }
)

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  function TooltipContent(
    { style, children, portal = true, portalProps = {}, ...props },
    propRef
  ) {
    const context = useTooltipContext()
    
    const propRefRef = useRef(propRef)
     propRefRef.current = propRef
 
     const stableRef = useMemo(() => (node: HTMLDivElement | null) => {
        if (!node) {
          context.refs.setFloating(null)
        } else if (context.elements.floating !== node) {
          context.refs.setFloating(node)
        }
        const p = propRefRef.current
      if (typeof p === "function") p(node)
      else if (p) (p as any).current = node
    }, [context.refs.setFloating])

    const ref = useMergeRefs([stableRef])

    if (!context.open) return null

    const content = (
      <div
        ref={ref}
        style={{
          ...context.floatingStyles,
          ...style,
        }}
        {...context.getFloatingProps(props)}
        className="tiptap-tooltip"
      >
        {children}
      </div>
    )

    if (portal) {
      return <FloatingPortal {...portalProps}>{content}</FloatingPortal>
    }

    return content
  }
)

Tooltip.displayName = "Tooltip"
TooltipTrigger.displayName = "TooltipTrigger"
TooltipContent.displayName = "TooltipContent"
