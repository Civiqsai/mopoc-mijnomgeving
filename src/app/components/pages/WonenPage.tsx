import { Home, MapPin, ExternalLink, ChevronRight } from "lucide-react";
import { Paragraph, Link, Alert, Heading } from "../nlds";
import { PageShell, SectionBlock, DataRow, LinkCard } from "./PageShell";

/* ── Buurtberichten mock data ── */

interface BuurtBericht {
  id: string;
  title: string;
  organisation: string;
  date: string;
  type: "vergunning" | "bestemmingsplan" | "melding" | "evenement";
}

const buurtBerichten: BuurtBericht[] = [
  {
    id: "1",
    title: "Omgevingsvergunning: verbouwing Maliebaan 12",
    organisation: "Gemeente Utrecht",
    date: "20/06/2024",
    type: "vergunning",
  },
  {
    id: "2",
    title: "Bestemmingsplan Binnenstad Utrecht – terinzagelegging",
    organisation: "Gemeente Utrecht",
    date: "15/06/2024",
    type: "bestemmingsplan",
  },
  {
    id: "3",
    title: "Melding evenement: Culturele Zondag Maliebaan",
    organisation: "Gemeente Utrecht",
    date: "10/06/2024",
    type: "evenement",
  },
  {
    id: "4",
    title: "Kapvergunning: 2 bomen Maliebaan nabij nr. 28",
    organisation: "Gemeente Utrecht",
    date: "05/06/2024",
    type: "vergunning",
  },
  {
    id: "5",
    title: "Omgevingsvergunning: dakopbouw Maliesingel 7",
    organisation: "Gemeente Utrecht",
    date: "28/05/2024",
    type: "vergunning",
  },
  {
    id: "6",
    title: "Melding: werkzaamheden riolering Maliebaan",
    organisation: "Gemeente Utrecht",
    date: "20/05/2024",
    type: "melding",
  },
];

const typeLabels: Record<string, { label: string; color: string }> = {
  vergunning: { label: "Vergunning", color: "var(--rhc-blue-700)" },
  bestemmingsplan: { label: "Bestemmingsplan", color: "var(--rhc-purple-900)" },
  melding: { label: "Melding", color: "var(--rhc-orange-700)" },
  evenement: { label: "Evenement", color: "var(--rhc-green-700)" },
};

export function WonenPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Wonen", current: true },
      ]}
      title="Wonen"
      intro="Overzicht van uw woning, energielabel, kadastrale en WOZ-gegevens, en berichten over uw buurt."
    >
      {/* ── Woninggegevens ── */}
      <SectionBlock title="Woninggegevens">
        <DataRow label="Adres" value="Maliebaan 34, 3581 CR Utrecht" />
        <DataRow label="Type woning" value="Tussenwoning (1935)" />
        <DataRow label="Oppervlakte" value="128 m²" />
        <DataRow label="Inhoud" value="384 m³" />
        <DataRow label="Eigendomssituatie" value="Eigenaar" />
      </SectionBlock>

      {/* ── WOZ-waarde ── */}
      <SectionBlock title="WOZ-waarde">
        <DataRow label="WOZ-waarde 2024" value="€ 385.000" />
        <DataRow label="WOZ-waarde 2023" value="€ 370.000" />
        <DataRow label="WOZ-waarde 2022" value="€ 342.000" />
        <DataRow label="Peildatum" value="1 januari 2023" />
        <DataRow
          label="Waarderingskamer"
          value="Vastgesteld door Gemeente Utrecht"
        />
        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <Paragraph
            style={{
              fontSize: "var(--rhc-text-sm)",
              color: "var(--color-text-secondary)",
            }}
          >
            Niet eens met de WOZ-waarde? U kunt binnen 6 weken na ontvangst van
            de beschikking bezwaar maken.
          </Paragraph>
        </div>
      </SectionBlock>

      {/* ── Energielabel ── */}
      <SectionBlock title="Energielabel">
        <DataRow
          label="Energielabel"
          value={
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--rhc-space-2)",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 24,
                  background: "#22c55e",
                  color: "white",
                  fontWeight: 700,
                  fontSize: "var(--rhc-text-sm)",
                  fontFamily: "var(--rhc-font-sans)",
                }}
              >
                B
              </span>
              Energielabel B
            </span>
          }
        />
        <DataRow label="Registratiedatum" value="8 maart 2021" />
        <DataRow label="Geldig tot" value="8 maart 2031" />
        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <Link
            href="https://www.ep-online.nl"
            style={{ fontSize: "var(--rhc-text-sm)" }}
          >
            <ExternalLink
              className="w-3 h-3 inline"
              style={{ verticalAlign: "middle", marginRight: 4 }}
            />
            Bekijk details op EP-online
          </Link>
        </div>
      </SectionBlock>

      {/* ── Kadastrale gegevens ── */}
      <SectionBlock title="Kadastrale gegevens">
        <DataRow label="Kadastraal perceel" value="UTR01-B-1234" />
        <DataRow label="Grootte perceel" value="185 m²" />
        <DataRow label="Hypotheek" value="Ja (ING Bank)" />
        <DataRow label="Koopsom (2019)" value="€ 325.000" />
        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <Link
            href="https://www.kadaster.nl"
            style={{ fontSize: "var(--rhc-text-sm)" }}
          >
            <ExternalLink
              className="w-3 h-3 inline"
              style={{ verticalAlign: "middle", marginRight: 4 }}
            />
            Bekijk bij het Kadaster
          </Link>
        </div>
      </SectionBlock>

      {/* ── Berichten over uw buurt ── */}
      <SectionBlock title="Berichten over uw buurt">
        <Alert type="info" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            <MapPin
              className="w-3.5 h-3.5 inline"
              style={{ verticalAlign: "middle", marginRight: 4 }}
            />
            Berichten in de buurt van Maliebaan 34, Utrecht (straal: 500 meter)
          </Paragraph>
        </Alert>

        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {buurtBerichten.map((bericht, i) => {
            const t = typeLabels[bericht.type];
            return (
              <li key={bericht.id}>
                <a
                  href="#"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--rhc-space-3)",
                    padding: "var(--rhc-space-3) 0",
                    textDecoration: "none",
                    color: "inherit",
                    borderTop:
                      i === 0 ? "1px solid var(--color-border)" : "none",
                    borderBottom: "1px solid var(--color-border)",
                    minHeight: 48,
                  }}
                >
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span
                      style={{
                        display: "block",
                        color: "var(--color-text)",
                        fontSize: "var(--rhc-text-sm)",
                        fontFamily: "var(--rhc-font-sans)",
                      }}
                    >
                      {bericht.title}
                    </span>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "var(--rhc-space-2)",
                        marginTop: 2,
                      }}
                    >
                      <span
                        style={{
                          fontSize: "var(--rhc-text-xs)",
                          fontWeight: 600,
                          color: t.color,
                          fontFamily: "var(--rhc-font-sans)",
                        }}
                      >
                        {t.label}
                      </span>
                      <span
                        style={{
                          color: "var(--color-text-secondary)",
                          fontSize: "var(--rhc-text-xs)",
                        }}
                      >
                        ·
                      </span>
                      <span
                        style={{
                          color: "var(--color-text-secondary)",
                          fontSize: "var(--rhc-text-xs)",
                          fontFamily: "var(--rhc-font-sans)",
                        }}
                      >
                        {bericht.date}
                      </span>
                    </span>
                  </span>
                  <ChevronRight
                    className="w-4 h-4 shrink-0"
                    style={{ color: "var(--color-text-secondary)" }}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div style={{ marginTop: "var(--rhc-space-4)" }}>
          <Link href="#" style={{ fontSize: "var(--rhc-text-sm)" }}>
            Bekijk alle buurtberichten →
          </Link>
        </div>
      </SectionBlock>

      {/* ── Links ── */}
      <SectionBlock title="Meer informatie">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--rhc-space-4)",
          }}
        >
          <LinkCard
            icon={<Home className="w-5 h-5" />}
            title="Kadaster"
            description="Eigendom, hypotheek en perceelgegevens"
            href="https://www.kadaster.nl"
            external
          />
          <LinkCard
            icon={<Home className="w-5 h-5" />}
            title="EP-online"
            description="Energielabel van uw woning"
            href="https://www.ep-online.nl"
            external
          />
        </div>
      </SectionBlock>
    </PageShell>
  );
}
