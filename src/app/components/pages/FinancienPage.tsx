import {
  Euro,
  Receipt,
  PiggyBank,
  TrendingUp,
  ExternalLink,
  Building2,
  Calculator,
} from "lucide-react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow, LinkCard } from "./PageShell";

export function FinancienPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Financiën", current: true },
      ]}
      title="Financiën"
      intro="Overzicht van uw inkomen, toeslagen, bijdragen en belastingen."
    >
      {/* ── Snelkoppelingen ── */}
      <SectionBlock title="Overzicht">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--rhc-space-4)",
          }}
        >
          <LinkCard
            icon={<Receipt className="w-5 h-5" />}
            title="Belastingdienst"
            description="Aangifte, voorlopige aanslag en aanslagregeling"
            href="https://mijn.belastingdienst.nl"
            external
          />
          <LinkCard
            icon={<Euro className="w-5 h-5" />}
            title="Toeslagen"
            description="Huurtoeslag, zorgtoeslag, kindgebonden budget"
            href="https://www.toeslagen.nl"
            external
          />
          <LinkCard
            icon={<PiggyBank className="w-5 h-5" />}
            title="SVB"
            description="AOW, kinderbijslag en Anw"
            href="https://www.svb.nl"
            external
          />
          <LinkCard
            icon={<TrendingUp className="w-5 h-5" />}
            title="Mijnpensioenoverzicht.nl"
            description="Uw opgebouwde en verwachte pensioen"
            href="https://www.mijnpensioenoverzicht.nl"
            external
          />
        </div>
      </SectionBlock>

      {/* ── Inkomen ── */}
      <SectionBlock title="Inkomen">
        <Alert type="info" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            Inkomengegevens zijn afkomstig van de Belastingdienst en UWV.
          </Paragraph>
        </Alert>
        <DataRow label="Werkgever" value="Ministerie van BZK" />
        <DataRow label="Bruto jaarloon 2023" value="€ 58.240" />
        <DataRow label="Netto maandloon" value="± € 3.420" />
        <DataRow label="Loonheffingskorting" value="Ja" />
      </SectionBlock>

      {/* ── Toeslagen ── */}
      <SectionBlock title="Toeslagen">
        <DataRow label="Zorgtoeslag" value="€ 0 per maand" />
        <DataRow
          label="Huurtoeslag"
          value={
            <span>
              Niet van toepassing{" "}
              <span
                style={{
                  fontSize: "var(--rhc-text-xs)",
                  color: "var(--color-text-secondary)",
                }}
              >
                (koopwoning)
              </span>
            </span>
          }
        />
        <DataRow label="Kinderopvangtoeslag" value="€ 420 per maand" />
        <DataRow label="Kindgebonden budget" value="€ 86 per maand" />
      </SectionBlock>

      {/* ── Belastingen ── */}
      <SectionBlock title="Belastingen">
        <DataRow label="Aangifte IB 2023" value="Ingediend op 28/03/2024" />
        <DataRow label="Voorlopige aanslag 2024" value="€ 1.240 (te betalen)" />
        <DataRow label="Status" value="Definitieve aanslag ontvangen" />
        <DataRow label="WOZ-waarde woning 2024" value="€ 385.000" />
        <DataRow label="Eigenwoningforfait" value="€ 2.310" />
      </SectionBlock>

      {/* ── Gemeentelijke heffingen ── */}
      <SectionBlock title="Gemeentelijke heffingen">
        <DataRow label="OZB eigenaar" value="€ 412 per jaar" />
        <DataRow label="Afvalstoffenheffing" value="€ 294 per jaar" />
        <DataRow label="Rioolheffing" value="€ 186 per jaar" />
        <DataRow label="Waterschapsheffing" value="€ 364 per jaar" />
      </SectionBlock>

      <Paragraph
        style={{
          fontSize: "var(--rhc-text-sm)",
          color: "var(--color-text-secondary)",
        }}
      >
        De weergegeven bedragen zijn gebaseerd op de meest recente beschikbare
        gegevens.{" "}
        <Link
          href="https://mijn.belastingdienst.nl"
          style={{ fontSize: "var(--rhc-text-sm)" }}
        >
          <ExternalLink
            className="w-3 h-3 inline"
            style={{ verticalAlign: "middle", marginRight: 4 }}
          />
          Bekijk details bij de Belastingdienst
        </Link>
      </Paragraph>
    </PageShell>
  );
}
