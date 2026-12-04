import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(
                "flex min-h-36 w-full rounded-xl border border-border bg-bg px-4 py-3 text-body text-text outline-none",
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

export { Textarea }
