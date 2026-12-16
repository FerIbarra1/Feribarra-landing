import { ArrowUp } from "lucide-react";
import { useI18n } from "@/i18n/use-i18n";

export function FooterSection() {
  const { dict } = useI18n();
  const k = dict.footer;

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4 font-mono text-label tracking-normal text-muted">
        {/* El año se fija en el build; si el visitante ya está en otro, no es un error. */}
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {k.rights}
        </p>
        {/* El scroll suave (o instantáneo con movimiento reducido) lo decide el CSS. */}
        <a
          href="#inicio"
          className="fi-link inline-flex min-h-11 items-center gap-1.5"
        >
          {k.backToTop}
          <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
