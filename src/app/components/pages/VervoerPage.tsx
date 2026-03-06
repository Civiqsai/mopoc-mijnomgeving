import { Car, ExternalLink, AlertTriangle } from "lucide-react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow, LinkCard } from "./PageShell";

export function VervoerPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Vervoer", current: true },
      ]}
      title="Vervoer"
      intro="Overzicht van uw voertuigen en bijbehorende gegevens van de RDW."
    >
      {/* ── Voertuig 1 ── */}
      <SectionBlock title="Volkswagen Golf (2019)">
        <Alert type="warning" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            <AlertTriangle
              className="w-3.5 h-3.5 inline"
              style={{ verticalAlign: "middle", marginRight: 4 }}
            />
            Uw APK-keuring verloopt op 15 augustus 2024. Maak tijdig een
            afspraak.
          </Paragraph>
        </Alert>

        <DataRow label="Kenteken" value="AB-123-C" />
        <DataRow label="Merk en type" value="Volkswagen Golf 1.4 TSI" />
        <DataRow label="Eerste toelating" value="14 juni 2019" />
        <DataRow label="Kleur" value="Grijs" />
        <DataRow label="Brandstof" value="Benzine" />
        <DataRow label="Vermogen" value="110 kW (150 pk)" />
        <DataRow label="Cilinderinhoud" value="1.395 cc" />
        <DataRow label="Massa rijklaar" value="1.310 kg" />
        <DataRow label="APK geldig tot" value="15 augustus 2024" />
        <DataRow label="Verzekeringsstatus" value="Verzekerd (WA + Casco)" />
        <DataRow label="Motorrijtuigenbelasting" value="€ 116 per kwartaal" />
        <DataRow label="CO₂-uitstoot" value="121 g/km" />
        <DataRow label="Energielabel" value="B" />
      </SectionBlock>

      {/* ── Voertuig 2 ── */}
      <SectionBlock title="Gazelle Orange C7+ (2022)">
        <Paragraph
          style={{
            color: "var(--color-text-secondary)",
            fontSize: "var(--rhc-text-sm)",
            marginBottom: "var(--rhc-space-3)",
          }}
        >
          E-bike – geen APK of MRB vereist
        </Paragraph>
        <DataRow label="Type" value="Elektrische fiets (speed pedelec)" />
        <DataRow label="Framenummer" value="GZ****892" />
        <DataRow label="Registratiedatum" value="maart 2022" />
        <DataRow label="Verzekeringsstatus" value="Verzekerd (WA)" />
      </SectionBlock>

      {/* ── Rijbewijs ── */}
      <SectionBlock title="Rijbewijs">
        <DataRow label="Rijbewijsnummer" value="****4821" />
        <DataRow label="Categorieën" value="B, BE" />
        <DataRow label="Afgiftedatum" value="22 september 2013" />
        <DataRow label="Geldig tot" value="22 september 2028" />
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
            icon={<Car className="w-5 h-5" />}
            title="RDW – Mijn RDW"
            description="Voertuiggegevens, APK en kentekenregistratie"
            href="https://www.rdw.nl"
            external
          />
          <LinkCard
            icon={<Car className="w-5 h-5" />}
            title="Belastingdienst – MRB"
            description="Motorrijtuigenbelasting berekenen"
            href="https://www.belastingdienst.nl/mrb"
            external
          />
        </div>
      </SectionBlock>
    </PageShell>
  );
}
