import { Briefcase, ExternalLink } from "lucide-react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow, LinkCard } from "./PageShell";

export function WerkPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Werk", current: true },
      ]}
      title="Werk"
      intro="Overzicht van uw arbeidsgegevens, pensioen en uitkeringen."
    >
      {/* ── Dienstverbanden ── */}
      <SectionBlock title="Huidig dienstverband">
        <DataRow label="Werkgever" value="Ministerie van BZK" />
        <DataRow label="Functie" value="Beleidsmedewerker" />
        <DataRow label="In dienst sinds" value="1 september 2018" />
        <DataRow label="Contracttype" value="Vast dienstverband" />
        <DataRow label="Uren per week" value="36" />
      </SectionBlock>

      {/* ── Vorige dienstverbanden ── */}
      <SectionBlock title="Vorige dienstverbanden">
        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
            marginBottom: "var(--rhc-space-3)",
          }}
        >
          <DataRow label="Werkgever" value="Gemeente Utrecht" />
          <DataRow label="Periode" value="Mar 2015 – Aug 2018" />
          <DataRow label="Functie" value="Junior beleidsadviseur" />
        </div>
        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
          }}
        >
          <DataRow label="Werkgever" value="Universiteit Utrecht" />
          <DataRow label="Periode" value="Sep 2012 – Feb 2015" />
          <DataRow label="Functie" value="Onderzoeksassistent" />
        </div>
      </SectionBlock>

      {/* ── Pensioen ── */}
      <SectionBlock title="Pensioen">
        <Alert type="info" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            Pensioengegevens zijn afkomstig van ABP en mijnpensioenoverzicht.nl.
          </Paragraph>
        </Alert>
        <DataRow label="Pensioenfonds" value="ABP" />
        <DataRow label="Opgebouwd pensioen" value="€ 12.840 bruto per jaar" />
        <DataRow
          label="Verwacht pensioen (67 jaar)"
          value="± € 28.400 bruto per jaar"
        />
        <DataRow label="AOW-leeftijd" value="67 jaar en 3 maanden" />
        <DataRow label="AOW-ingangsdatum" value="Juni 2052" />
      </SectionBlock>

      {/* ── Uitkeringen ── */}
      <SectionBlock title="Uitkeringen">
        <Paragraph
          style={{
            color: "var(--color-text-secondary)",
            fontSize: "var(--rhc-text-sm)",
          }}
        >
          U ontvangt momenteel geen uitkeringen via UWV of SVB (anders dan
          kinderbijslag).
        </Paragraph>
        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <DataRow
            label="Kinderbijslag (SVB)"
            value="€ 269,76 per kwartaal (2 kinderen)"
          />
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
            icon={<Briefcase className="w-5 h-5" />}
            title="UWV – Mijn UWV"
            description="Werkloosheid, ziekte en arbeidsongeschiktheid"
            href="https://www.uwv.nl/mijnuwv"
            external
          />
          <LinkCard
            icon={<Briefcase className="w-5 h-5" />}
            title="Mijnpensioenoverzicht.nl"
            description="Volledig overzicht van al uw pensioenen"
            href="https://www.mijnpensioenoverzicht.nl"
            external
          />
        </div>
      </SectionBlock>
    </PageShell>
  );
}
