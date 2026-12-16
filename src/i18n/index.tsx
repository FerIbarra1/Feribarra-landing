import { useCallback, useMemo } from "react"
import type { ReactNode } from "react"
import { es } from "./es"
import { en } from "./en"
import { I18nContext, get } from "./context"
import type { Lang } from "./context"

const dictionaries = { es, en }

// El idioma llega de la ruta (ver src/lib/routes.ts) y el HTML ya sale
// pre-renderizado en ese idioma; <html lang> lo fija el script de build.
export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const dict = dictionaries[lang]
  const t = useCallback((path: string) => get(dict, path, path), [dict])
  const value = useMemo(() => ({ lang, t, dict }), [lang, dict, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
