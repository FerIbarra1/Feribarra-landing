import { Toaster } from "react-hot-toast"
import { I18nProvider } from "@/i18n"
import type { Route } from "@/lib/routes"
import HomePage from "@/pages/home"
import ServicesPage from "@/pages/services"

// Mismo árbol en el servidor (entry-server.tsx) y en el cliente (main.tsx):
// si difirieran, la hidratación descartaría el HTML pre-renderizado.
export default function App({ route }: { route: Route }) {
    return (
        <I18nProvider lang={route.lang}>
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: "var(--surface)",
                        color: "var(--text)",
                        border: "1px solid var(--border)",
                        borderRadius: "14px",
                        fontSize: "14px",
                    },
                    iconTheme: { primary: "var(--accent)", secondary: "var(--accent-ink)" },
                }}
            />
            <Page route={route} />
        </I18nProvider>
    )
}

function Page({ route }: { route: Route }) {
    switch (route.page) {
        case "home":
            return <HomePage route={route} />
        case "services":
            return <ServicesPage route={route} />
    }
}
