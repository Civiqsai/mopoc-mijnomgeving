import { ExternalLink } from "lucide-react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow } from "./PageShell";

export function IdentiteitPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Identiteit", current: true },
      ]}
      title="Identiteit"
      intro="Hier vindt u uw persoonlijke gegevens zoals geregistreerd in de Basisregistratie Personen (BRP)."
    >
      <Alert type="info" style={{ marginBottom: "var(--rhc-space-8)" }}>
        <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
          De gegevens op deze pagina komen uit de Basisregistratie Personen
          (BRP). Kloppen uw gegevens niet? Neem dan contact op met uw gemeente.
        </Paragraph>
      </Alert>

      <SectionBlock title="Persoonsgegevens">
        <DataRow label="Naam" value="Jan Willem de Vries" />
        <DataRow label="Geboortedatum" value="14 maart 1985" />
        <DataRow label="Geboorteplaats" value="Utrecht" />
        <DataRow label="Geslacht" value="Man" />
        <DataRow label="Nationaliteit" value="Nederlandse" />
        <DataRow label="Burgerservicenummer" value="****-**-487" />
        <DataRow label="Burgerlijke staat" value="Gehuwd" />
      </SectionBlock>

      <SectionBlock title="Adres">
        <DataRow label="Woonadres" value="Maliebaan 34" />
        <DataRow label="Postcode en plaats" value="3581 CR Utrecht" />
        <DataRow label="Sinds" value="15 juni 2019" />
        <DataRow label="Gemeente" value="Utrecht" />
      </SectionBlock>

      <SectionBlock title="Gezinssamenstelling">
        <DataRow label="Partner" value="Maria de Vries-Jansen" />
        <DataRow label="Kind 1" value="Emma de Vries (2017)" />
        <DataRow label="Kind 2" value="Liam de Vries (2020)" />
      </SectionBlock>

      <SectionBlock title="Reisdocumenten">
        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
            marginBottom: "var(--rhc-space-3)",
          }}
        >
          <DataRow label="Soort" value="Paspoort" />
          <DataRow label="Documentnummer" value="NP****K72" />
          <DataRow label="Geldig tot" value="23 september 2028" />
        </div>
        <div
          style={{
            border: "1px solid var(--color-border-subtle)",
            padding: "var(--rhc-space-4)",
          }}
        >
          <DataRow label="Soort" value="Identiteitskaart" />
          <DataRow label="Documentnummer" value="ID****M91" />
          <DataRow label="Geldig tot" value="14 maart 2027" />
        </div>
      </SectionBlock>

      <Paragraph
        style={{
          fontSize: "var(--rhc-text-sm)",
          color: "var(--color-text-secondary)",
        }}
      >
        Gegevens onjuist?{" "}
        <Link href="#" style={{ fontSize: "var(--rhc-text-sm)" }}>
          <ExternalLink
            className="w-3 h-3 inline"
            style={{ verticalAlign: "middle", marginRight: 4 }}
          />
          Neem contact op met uw gemeente
        </Link>
      </Paragraph>
    </PageShell>
  );
}
