import { cva, type VariantProps } from "class-variance-authority"

export const buttonVariants = cva(
    "fi-btn rounded-btn font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                // Acción principal: acento con tinta de contraste.
                default: "bg-accent text-accent-ink font-semibold",
                // Acción secundaria: borde sobre superficie.
                outline: "border border-border bg-surface text-text hover:border-accent",
                // Sin caja: solo cambia el fondo al pasar.
                ghost: "text-text hover:bg-surface-2",
                // Botón de la barra: píldora con la tinta del texto.
                ink: "bg-text text-bg",
            },
            size: {
                default: "h-11 px-4 text-small",
                sm: "h-11 px-3.5 text-small",
                lg: "h-[52px] px-6 text-body",
                icon: "size-11 rounded-full",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
