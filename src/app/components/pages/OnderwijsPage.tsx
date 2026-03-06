import { GraduationCap, ExternalLink } from "lucide-react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow, LinkCard } from "./PageShell";

export function OnderwijsPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Onderwijs", current: true },
      ]}
      title="Onderwijs"
      intro="Overzicht van uw diploma's, studiefinanciering en studieschuld."
    >
      {/* ── Diploma's ── */}
      <SectionBlock title="Diploma's en getuigschriften">
        <Alert type="info" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            Diploma-informatie is afkomstig uit het Diplomaregister (DUO).
          </Paragraph>
        </Alert>

        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
            marginBottom: "var(--rhc-space-3)",
          }}
        >
          <DataRow label="Opleiding" value="Master Bestuurskunde" />
          <DataRow label="Instelling" value="Universiteit Utrecht" />
          <DataRow label="Diploma behaald" value="24 augustus 2012" />
          <DataRow label="Niveau" value="WO Master (NLQF 7)" />
        </div>

        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
            marginBottom: "var(--rhc-space-3)",
          }}
        >
          <DataRow
            label="Opleiding"
            value="Bachelor Bestuurs- en Organisatiewetenschap"
          />
          <DataRow label="Instelling" value="Universiteit Utrecht" />
          <DataRow label="Diploma behaald" value="30 juni 2010" />
          <DataRow label="Niveau" value="WO Bachelor (NLQF 6)" />
        </div>

        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
          }}
        >
          <DataRow label="Opleiding" value="VWO" />
          <DataRow label="Instelling" value="Stedelijk Gymnasium Utrecht" />
          <DataRow label="Diploma behaald" value="juni 2007" />
          <DataRow label="Profiel" value="Economie & Maatschappij" />
        </div>

        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <Link
            href="https://duo.nl/particulier/diplomas"
            style={{ fontSize: "var(--rhc-text-sm)" }}
          >
            <ExternalLink
              className="w-3 h-3 inline"
              style={{ verticalAlign: "middle", marginRight: 4 }}
            />
            Bekijk al uw diploma's op DUO
          </Link>
        </div>
      </SectionBlock>

      {/* ── Studiefinanciering ── */}
      <SectionBlock title="Studiefinanciering">
        <DataRow label="Basisbeurs (gift)" value="Ontvangen (2007–2012)" />
        <DataRow label="Aanvullende beurs" value="Niet ontvangen" />
        <DataRow label="OV-studentenkaart" value="Week (2007–2012)" />
      </SectionBlock>

      {/* ── Studieschuld ── */}
      <SectionBlock title="Studieschuld">
        <DataRow label="Oorspronkelijke schuld" value="€ 14.200" />
        <DataRow label="Resterende schuld" value="€ 3.840" />
        <DataRow label="Maandbedrag" value="€ 89 per maand" />
        <DataRow label="Rentepercentage" value="0,46%" />
        <DataRow label="Verwachte einddatum" value="Januari 2028" />

        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <Paragraph
            style={{
              fontSize: "var(--rhc-text-sm)",
              color: "var(--color-text-secondary)",
            }}
          >
            U betaalt uw studieschuld via automatische incasso bij DUO.
          </Paragraph>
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
            icon={<GraduationCap className="w-5 h-5" />}
            title="DUO – Mijn DUO"
            description="Studiefinanciering, diploma's en terugbetaling"
            href="https://duo.nl"
            external
          />
          <LinkCard
            icon={<GraduationCap className="w-5 h-5" />}
            title="Diplomaregister"
            description="Overzicht van al uw behaalde diploma's"
            href="https://duo.nl/particulier/diplomas"
            external
          />
        </div>
      </SectionBlock>
    </PageShell>
  );
}
