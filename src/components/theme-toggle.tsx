import { Check, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/use-i18n";

type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme";

// Oscuro por defecto. "system" se guarda de forma explícita para distinguirlo
// de "el visitante nunca eligió". El script de index.html sigue la misma regla.
function readStoredTheme(): Theme {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === "light" || saved === "dark" || saved === "system" ? saved : "dark";
    } catch {
        // Private mode / blocked site data.
        return "dark";
    }
}

function applyTheme(theme: Theme) {
    const html = document.documentElement;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    html.classList.toggle("dark", theme === "dark" || (theme === "system" && prefersDark));
}

function persistTheme(theme: Theme) {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Persisting the choice is best-effort; the class already applied.
    }
}

export function ThemeToggle() {
    const { t } = useI18n();
    // "dark" en el primer render para coincidir con el HTML pre-renderizado; la
    // preferencia guardada se lee ya montado. Ese estado solo marca la opción con
    // la palomita: el script de index.html ya aplicó la clase antes del primer pintado.
    const [theme, setThemeState] = useState<Theme>("dark");

    useEffect(() => {
        setThemeState(readStoredTheme());
    }, []);

    useEffect(() => {
        if (theme !== "system") return;
        const query = window.matchMedia("(prefers-color-scheme: dark)");
        const listener = () => applyTheme("system");
        query.addEventListener("change", listener);
        return () => query.removeEventListener("change", listener);
    }, [theme]);

    const choose = (next: Theme) => {
        setThemeState(next);
        applyTheme(next);
        persistTheme(next);
    };

    const options: { value: Theme; label: string }[] = [
        { value: "light", label: t("theme.light") },
        { value: "dark", label: t("theme.dark") },
        { value: "system", label: t("theme.system") },
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    className="relative"
                    aria-label={t("theme.toggle")}
                >
                    <Sun
                        aria-hidden="true"
                        className="h-[18px] w-[18px] rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0"
                    />
                    <Moon
                        aria-hidden="true"
                        className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100"
                    />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {options.map((o) => (
                    <DropdownMenuItem key={o.value} onSelect={() => choose(o.value)}>
                        {o.label}
                        {theme === o.value && (
                            <Check aria-hidden="true" className="h-4 w-4 text-accent" />
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
