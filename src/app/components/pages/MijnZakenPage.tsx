import { ChevronRight } from "lucide-react";
import { Paragraph, Link } from "../nlds";
import { PageShell, SectionBlock, StatusBadge } from "./PageShell";

interface Zaak {
  id: string;
  title: string;
  organisation: string;
  date: string;
  status: "actief" | "afgerond" | "wachtend" | "aandacht";
  statusLabel: string;
}

const lopendeZaken: Zaak[] = [
  {
    id: "1",
    title: "Aanvraag omgevingsvergunning uitbouw",
    organisation: "Gemeente Den Haag",
    date: "01/05/2024",
    status: "wachtend",
    statusLabel: "Wachtend op beoordeling",
  },
  {
    id: "2",
    title: "Klacht geluidsoverlast bouwwerkzaamheden",
    organisation: "Gemeente Utrecht",
    date: "18/06/2024",
    status: "actief",
    statusLabel: "In behandeling",
  },
  {
    id: "3",
    title: "Bezwaar WOZ-waarde 2024",
    organisation: "Gemeente Amsterdam",
    date: "10/03/2024",
    status: "aandacht",
    statusLabel: "Actie vereist",
  },
];

const afgerondeZaken: Zaak[] = [
  {
    id: "4",
    title: "Aanvraag parkeervergunning",
    organisation: "Gemeente Utrecht",
    date: "15/12/2023",
    status: "afgerond",
    statusLabel: "Afgerond",
  },
  {
    id: "5",
    title: "Wijziging kinderopvangtoeslag",
    organisation: "Belastingdienst/Toeslagen",
    date: "01/11/2023",
    status: "afgerond",
    statusLabel: "Afgerond",
  },
  {
    id: "6",
    title: "Verlenging rijbewijs",
    organisation: "Gemeente Utrecht",
    date: "22/09/2023",
    status: "afgerond",
    statusLabel: "Afgerond",
  },
];

function ZaakRow({ zaak, isFirst }: { zaak: Zaak; isFirst: boolean }) {
  return (
    <a
      href="#"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--rhc-space-4)",
        padding: "var(--rhc-space-4) 0",
        textDecoration: "none",
        color: "inherit",
        borderTop: isFirst ? "1px solid var(--color-border)" : "none",
        borderBottom: "1px solid var(--color-border)",
        minHeight: 52,
      }}
    >
      <span style={{ flex: 1, minWidth: 0 }}>
        <span
          style={{
            display: "block",
            fontWeight: 600,
            color: "var(--color-text)",
            fontSize: "var(--rhc-text-sm)",
            fontFamily: "var(--rhc-font-sans)",
          }}
        >
          {zaak.title}
        </span>
        <span
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "var(--rhc-space-2)",
            marginTop: 2,
          }}
        >
          <span
            style={{
              color: "var(--color-text-secondary)",
              fontSize: "var(--rhc-text-xs)",
              fontFamily: "var(--rhc-font-sans)",
            }}
          >
            {zaak.organisation}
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
            {zaak.date}
          </span>
        </span>
      </span>
      <StatusBadge status={zaak.status} label={zaak.statusLabel} />
      <ChevronRight
        className="w-4 h-4 shrink-0"
        style={{ color: "var(--color-text-secondary)" }}
      />
    </a>
  );
}

export function MijnZakenPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "MijnZaken", current: true },
      ]}
      title="MijnZaken"
      intro="Hier vindt u een overzicht van al uw lopende en afgeronde zaken bij de overheid."
    >
      <SectionBlock title={`Lopende zaken (${lopendeZaken.length})`}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {lopendeZaken.map((zaak, i) => (
            <li key={zaak.id}>
              <ZaakRow zaak={zaak} isFirst={i === 0} />
            </li>
          ))}
        </ul>
      </SectionBlock>

      <SectionBlock title={`Afgeronde zaken (${afgerondeZaken.length})`}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {afgerondeZaken.map((zaak, i) => (
            <li key={zaak.id}>
              <ZaakRow zaak={zaak} isFirst={i === 0} />
            </li>
          ))}
        </ul>
        <div style={{ marginTop: "var(--rhc-space-4)" }}>
          <Link href="#" style={{ fontSize: "var(--rhc-text-sm)" }}>
            Bekijk alle afgeronde zaken →
          </Link>
        </div>
      </SectionBlock>

      <Paragraph
        style={{
          fontSize: "var(--rhc-text-sm)",
          color: "var(--color-text-secondary)",
        }}
      >
        Niet alle organisaties zijn aangesloten op MijnZaken.{" "}
        <Link href="#">Bekijk welke organisaties zijn aangesloten</Link>
      </Paragraph>
    </PageShell>
  );
}
