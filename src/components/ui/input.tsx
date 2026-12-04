import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
    return (
        <input
            type={type}
            data-slot="input"
            className={cn(
                "flex h-12 w-full min-w-0 rounded-xl border border-border bg-bg px-4 text-body text-text outline-none",
                "placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200",
                "hover:border-muted/60",
                "focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_28%,transparent)]",
                "aria-invalid:border-danger aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklab,var(--danger)_28%,transparent)]",
                "disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            {...props}
        />
    )
}

export { Input }
