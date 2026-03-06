import { Heart, ExternalLink } from "lucide-react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow, LinkCard } from "./PageShell";

export function GezondheidPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Gezondheid", current: true },
      ]}
      title="Gezondheid"
      intro="Overzicht van uw gezondheidsgerelateerde registraties bij de overheid."
    >
      {/* ── Donorregistratie ── */}
      <SectionBlock title="Donorregistratie">
        <Alert type="info" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            Uw keuze in het Donorregister is vastgelegd. U kunt deze op elk
            moment wijzigen.
          </Paragraph>
        </Alert>
        <DataRow label="Registratie" value="Ja, geregistreerd" />
        <DataRow
          label="Keuze"
          value="Ja, ik geef toestemming (alle organen en weefsels)"
        />
        <DataRow label="Geregistreerd op" value="12 april 2020" />
        <div style={{ marginTop: "var(--rhc-space-3)" }}>
          <Link
            href="https://www.donorregister.nl"
            style={{ fontSize: "var(--rhc-text-sm)" }}
          >
            <ExternalLink
              className="w-3 h-3 inline"
              style={{ verticalAlign: "middle", marginRight: 4 }}
            />
            Wijzig uw keuze op donorregister.nl
          </Link>
        </div>
      </SectionBlock>

      {/* ── Zorgverzekering ── */}
      <SectionBlock title="Zorgverzekering">
        <DataRow label="Verzekeraar" value="CZ" />
        <DataRow label="Polisnummer" value="****8923" />
        <DataRow label="Type" value="Basisverzekering + aanvullend" />
        <DataRow label="Eigen risico 2024" value="€ 385" />
        <DataRow label="Verbruikt eigen risico" value="€ 127" />
      </SectionBlock>

      {/* ── Persoonsgebonden budget ── */}
      <SectionBlock title="Persoonsgebonden budget (PGB)">
        <Paragraph
          style={{
            color: "var(--color-text-secondary)",
            fontSize: "var(--rhc-text-sm)",
            marginBottom: "var(--rhc-space-3)",
          }}
        >
          U heeft momenteel geen PGB-toekenning.
        </Paragraph>
        <Link
          href="https://www.svb.nl/pgb"
          style={{ fontSize: "var(--rhc-text-sm)" }}
        >
          <ExternalLink
            className="w-3 h-3 inline"
            style={{ verticalAlign: "middle", marginRight: 4 }}
          />
          Meer over PGB bij SVB
        </Link>
      </SectionBlock>

      {/* ── Wmo ── */}
      <SectionBlock title="Wmo-voorzieningen">
        <DataRow label="Huishoudelijke hulp" value="Niet aangevraagd" />
        <DataRow label="Hulpmiddelen" value="Niet aangevraagd" />
        <DataRow label="Eigen bijdrage CAK" value="Niet van toepassing" />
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
            icon={<Heart className="w-5 h-5" />}
            title="Donorregister"
            description="Registreer of wijzig uw donorkeuze"
            href="https://www.donorregister.nl"
            external
          />
          <LinkCard
            icon={<Heart className="w-5 h-5" />}
            title="CAK"
            description="Eigen bijdrage Wmo en Wlz"
            href="https://www.hetcak.nl"
            external
          />
        </div>
      </SectionBlock>
    </PageShell>
  );
}
