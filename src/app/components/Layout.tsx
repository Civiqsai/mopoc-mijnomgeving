import { useState, useRef, useEffect } from "react";
import { Outlet } from "react-router";
import { LogOut, Menu, X, Bot } from "lucide-react";
import {
  Page,
  Rijkslint,
  PageHeader,
  Button,
  Paragraph,
  Link,
  Footer,
} from "./nlds";
import { LeftNav } from "./LeftNav";
import { AIChat } from "./AIChat";

const FOOTER_COLUMNS = [
  {
    heading: "Disclaimer",
    links: [
      { label: "Dit is een proof-of-concept website", href: "#" },
      {
        label: "De officiële MijnOverheid website",
        href: "https://mijn.overheid.nl",
      },
    ],
  },
  {
    heading: "Over deze site",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Cookies", href: "#" },
      { label: "Toegankelijkheid", href: "#" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Bel 1400 (gratis)", href: "#" },
      { label: "Contactformulier", href: "#" },
    ],
  },
];

export function Layout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerH, setHeaderH] = useState(100);

  useEffect(() => {
    if (!headerRef.current) return;
    const measure = () => {
      const h = headerRef.current?.getBoundingClientRect().height ?? 100;
      setHeaderH(h);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(headerRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <Page>
      <div className="flex flex-col min-h-screen">
        {/* Rijkslint + Header */}
        <div
          ref={headerRef}
          className="shrink-0"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 20,
            background: "var(--color-surface)",
          }}
        >
          <Rijkslint />
          <PageHeader>
            <div
              className="flex items-center justify-between"
              style={{
                maxWidth: 1440,
                margin: "0 auto",
                padding: "var(--rhc-space-3) var(--rhc-space-4)",
                minHeight: 96,
                alignItems: "flex-end",
                paddingBottom: "var(--rhc-space-4)",
              }}
            >
              <div
                className="flex items-center"
                style={{ gap: "var(--rhc-space-3)" }}
              >
                <div className="md:hidden">
                  <Button
                    appearance="subtle"
                    icon
                    onClick={() => setMobileNavOpen(!mobileNavOpen)}
                    aria-label="Menu"
                    style={{ padding: 8 }}
                  >
                    {mobileNavOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <Menu className="w-5 h-5" />
                    )}
                  </Button>
                </div>
                <a
                  href="/"
                  style={{
                    color: "var(--color-text-brand)",
                    fontWeight: 700,
                    fontSize: "var(--rhc-text-xl)",
                    fontFamily: "var(--rhc-font-sans)",
                    lineHeight: 1.2,
                    textDecoration: "none",
                  }}
                >
                  MijnOmgeving
                </a>
              </div>
              <div
                className="flex items-center"
                style={{ gap: "var(--rhc-space-4)" }}
              >
                <Paragraph
                  className="hidden sm:block"
                  style={{ lineHeight: 1.2, fontSize: "var(--rhc-text-sm)" }}
                >
                  Jan de Vries
                </Paragraph>
                <Link
                  href="#"
                  className="hidden sm:flex"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "var(--rhc-text-sm)",
                  }}
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden md:inline">Uitloggen</span>
                </Link>
              </div>
            </div>
          </PageHeader>
          <a
            href="/"
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 30,
              lineHeight: 0,
            }}
          >
            <img
              src="/images/logo-rijksoverheid.svg"
              alt="Rijksoverheid - Naar homepagina"
              className="h-16 md:h-20 w-auto"
            />
          </a>
        </div>

        {/* Main Body */}
        <div className="flex-1" style={{ background: "var(--color-surface)" }}>
          <div className="flex" style={{ maxWidth: 1440, margin: "0 auto" }}>
            {/* Left side nav */}
            <aside
              className="hidden md:block shrink-0"
              style={{
                width: "clamp(160px, 16vw, 220px)",
                position: "sticky",
                top: headerH,
                alignSelf: "flex-start",
                height: `calc(100vh - ${headerH}px)`,
                overflowY: "auto",
              }}
            >
              <LeftNav onNavigate={() => setMobileNavOpen(false)} />
            </aside>

            {/* Center content */}
            <main className="flex-1 min-w-0">
              <Outlet />
            </main>

            {/* Right AI chat */}
            <aside
              className="hidden lg:flex shrink-0"
              style={{
                width: "clamp(320px, 26vw, 400px)",
                borderLeft: "1px solid var(--color-border)",
                borderRight: "1px solid var(--color-border)",
                background: "var(--color-surface-chat)",
                position: "sticky",
                top: headerH,
                alignSelf: "flex-start",
                height: `calc(100vh - ${headerH}px)`,
              }}
            >
              <AIChat />
            </aside>
          </div>
        </div>

        {/* Footer */}
        <Footer
          columns={FOOTER_COLUMNS}
          copyright="Dit is een proof-of-concept. Geen officiële website van de Rijksoverheid."
        />

        {/* Mobile: Nav drawer */}
        {mobileNavOpen && (
          <div className="md:hidden fixed inset-0 z-50">
            <div
              className="absolute inset-0"
              style={{ background: "rgba(0,0,0,0.5)" }}
              onClick={() => setMobileNavOpen(false)}
              aria-hidden="true"
            />
            <div
              className="absolute top-0 left-0 bottom-0 overflow-y-auto"
              style={{
                width: "clamp(280px, 80vw, 340px)",
                background: "var(--color-surface)",
                boxShadow: "var(--rhc-shadow-lg)",
              }}
            >
              <div
                className="flex items-center justify-between"
                style={{
                  padding: "var(--rhc-space-4)",
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                <span
                  style={{
                    color: "var(--color-text-brand)",
                    fontWeight: 700,
                    fontSize: "var(--rhc-text-lg)",
                    fontFamily: "var(--rhc-font-sans)",
                  }}
                >
                  Navigatie
                </span>
                <Button
                  appearance="subtle"
                  icon
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Sluiten"
                  style={{ padding: 8 }}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <LeftNav onNavigate={() => setMobileNavOpen(false)} />
            </div>
          </div>
        )}

        {/* Mobile: AI Chat FAB */}
        {!mobileChatOpen && (
          <button
            onClick={() => setMobileChatOpen(true)}
            className="lg:hidden fixed z-40 flex items-center justify-center"
            style={{
              bottom: "var(--rhc-space-6)",
              right: "var(--rhc-space-6)",
              width: 56,
              height: 56,
              borderRadius: "var(--rhc-radius-full)",
              background: "var(--rhc-blue-800)",
              color: "var(--rhc-white)",
              border: "none",
              cursor: "pointer",
              boxShadow: "var(--rhc-shadow-lg)",
            }}
            aria-label="Open AI Assistent"
          >
            <Bot className="w-6 h-6" />
          </button>
        )}

        {mobileChatOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex flex-col">
            <div
              className="flex-1"
              style={{ background: "rgba(0,0,0,0.5)" }}
              onClick={() => setMobileChatOpen(false)}
              aria-hidden="true"
            />
            <div
              style={{
                maxHeight: "85vh",
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
                background: "var(--color-surface-chat)",
                boxShadow: "0 -4px 20px rgba(0,0,0,0.15)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              <div
                className="flex justify-center"
                style={{ padding: "var(--rhc-space-2)" }}
              >
                <div
                  style={{
                    width: 40,
                    height: 4,
                    borderRadius: 2,
                    background: "var(--color-border)",
                  }}
                />
              </div>
              <div
                style={{
                  flex: 1,
                  minHeight: 0,
                  display: "flex",
                  flexDirection: "column",
                  height: "70vh",
                }}
              >
                <AIChat onClose={() => setMobileChatOpen(false)} />
              </div>
            </div>
          </div>
        )}
      </div>
    </Page>
  );
}
