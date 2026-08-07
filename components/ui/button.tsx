import * as React from "react"; 
import { Slot } from "radix-ui"; 
import { cva, type VariantProps } from "class-variance-authority"; 
import { cn } from "@/lib/utils"; 
 
const buttonVariants = cva( 
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wide", 
  { 
      variants: { 
        variant: { 
          default: 
            "bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer", 
          
          destructive: 
            "bg-destructive text-destructive-foreground hover:bg-destructive/90 cursor-pointer", 

          outline: 
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground cursor-pointer", 

          secondary: 
            "bg-secondary text-secondary-foreground hover:bg-secondary/80 cursor-pointer", 

          ghost: "hover:bg-accent hover:text-accent-foreground cursor-pointer", 

          link: "text-primary underline-offset-4 hover:underline cursor-pointer", 

          // Duolingo Style Colors - Main & Outline
          blue: 
            "bg-[#3b82f6] text-white hover:bg-[#3b82f6]/90 border-[#2563eb] border-b-4 active:border-b-0 cursor-pointer", 
          blueOutline: "bg-white border border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6]/10 cursor-pointer", 
 
          teal: 
            "bg-[#14b8a6] text-white hover:bg-[#14b8a6]/90 border-[#0d9488] border-b-4 active:border-b-0 cursor-pointer", 
          tealOutline: "bg-white border border-[#14b8a6] text-[#14b8a6] hover:bg-[#14b8a6]/10 cursor-pointer", 

          orange: 
            "bg-[#f97316] text-white hover:bg-[#f97316]/90 border-[#ea580c] border-b-4 active:border-b-0 cursor-pointer", 
          orangeOutline: "bg-white border border-[#f97316] text-[#f97316] hover:bg-[#f97316]/10 cursor-pointer", 
 
          purple: 
            "bg-[#a855f7] text-white hover:bg-[#a855f7]/90 border-[#9333ea] border-b-4 active:border-b-0 cursor-pointer", 
          purpleOutline: "bg-white border border-[#a855f7] text-[#a855f7] hover:bg-[#a855f7]/10 cursor-pointer", 

          green: 
            "bg-[#22c55e] text-white hover:bg-[#22c55e]/90 border-[#16a34a] border-b-4 active:border-b-0 cursor-pointer", 
          greenOutline: "bg-white border border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 cursor-pointer", 

          red: 
            "bg-[#ef4444] text-white hover:bg-[#ef4444]/90 border-[#dc2626] border-b-4 active:border-b-0 cursor-pointer", 
          redOutline: "bg-white border border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/10 cursor-pointer", 

          gray: 
            "bg-[#9ca3af] text-white hover:bg-[#9ca3af]/90 border-[#6b7280] border-b-4 active:border-b-0 cursor-pointer", 
          grayOutline: "bg-white border border-[#9ca3af] text-[#9ca3af] hover:bg-[#9ca3af]/10 cursor-pointer", 

          // Legacy / Special Aliases
          locked: 
            "bg-[#e5e5e5] text-[#afafaf] border-[#d4d4d4] border-b-4 active:border-b-0 cursor-pointer", 
 
          primary: 
            "bg-[#3b82f6] text-white hover:bg-[#3b82f6]/90 border-[#2563eb] border-b-4 active:border-b-0 cursor-pointer", 
          primaryOutline: "bg-white border border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6]/10 cursor-pointer", 
 
          secondaryCustom: 
            "bg-[#f97316] text-white hover:bg-[#f97316]/90 border-[#ea580c] border-b-4 active:border-b-0 cursor-pointer", 
          secondaryOutline: "bg-white text-[#f97316] hover:bg-slate-100 cursor-pointer", 
 
          danger: 
            "bg-[#f43f5e] text-white hover:bg-[#f43f5e]/90 border-[#e11d48] border-b-4 active:border-b-0 cursor-pointer", 
          dangerOutline: "bg-white text-[#f43f5e] hover:bg-slate-100 cursor-pointer", 
 
          super: 
            "bg-[#6366f1] text-white hover:bg-[#6366f1]/90 border-[#4f46e5] border-b-4 active:border-b-0 cursor-pointer", 
          superOutline: "bg-white text-[#6366f1] hover:bg-slate-100 cursor-pointer",  

          indigo:
            "bg-[#6366f1] text-white hover:bg-[#6366f1]/90 border-[#4f46e5] border-b-4 active:border-b-0 cursor-pointer",
          indigoOutline: "bg-white border border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1]/10 cursor-pointer",
 
          sidebar: 
            "bg-transparent text-slate-500 border-2 border-transparent hover:bg-slate-100 transition-none cursor-pointer", 
          sidebarOutline: 
            "bg-[#3b82f6]/15 text-[#3b82f6] border-[#3b82f6]/30 border-2 hover:bg-[#3b82f6]/20 transition-none cursor-pointer", 
        }, 
      size: { 
        default: "h-11 px-4 py-2", 
        sm: "h-9 px-3", 
        lg: "h-12 px-8", 
        icon: "h-10 w-10", 

        // custom 
        rounded: "rounded-full", 
      }, 
    }, 
    defaultVariants: { 
      variant: "default", 
      size: "default", 
    }, 
  } 
); 
 
export interface ButtonProps 
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, 
    VariantProps<typeof buttonVariants> { 
  asChild?: boolean; 
} 
 
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>( 
  ({ className, variant, size, asChild = false, ...props }, ref) => { 
    const Comp = asChild ? Slot.Root : "button"; 
    return ( 
      <Comp
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={cn(buttonVariants({ variant, size, className }))} 
        ref={ref} 
        {...props} 
      /> 
    ); 
  } 
); 
Button.displayName = "Button"; 
 
export { Button, buttonVariants };
