import { useState } from "react";
import { Paragraph, Link, Alert } from "../nlds";
import { PageShell, SectionBlock, DataRow } from "./PageShell";

interface ToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

function SettingToggle({ label, description, checked, onChange }: ToggleProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--rhc-space-4)",
        padding: "var(--rhc-space-3) 0",
        borderBottom: "1px solid var(--color-border-subtle)",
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
          {label}
        </span>
        <span
          style={{
            display: "block",
            color: "var(--color-text-secondary)",
            fontSize: "var(--rhc-text-xs)",
            fontFamily: "var(--rhc-font-sans)",
            marginTop: 2,
          }}
        >
          {description}
        </span>
      </span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          position: "relative",
          width: 44,
          height: 24,
          borderRadius: 12,
          border: "2px solid",
          borderColor: checked ? "var(--rhc-blue-800)" : "var(--color-border)",
          background: checked
            ? "var(--rhc-blue-800)"
            : "var(--color-surface-secondary)",
          cursor: "pointer",
          flexShrink: 0,
          padding: 0,
          transition: "background 0.15s ease, border-color 0.15s ease",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: checked ? 22 : 2,
            width: 16,
            height: 16,
            borderRadius: "var(--rhc-radius-full)",
            background: "var(--rhc-white)",
            transition: "left 0.15s ease",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          }}
        />
      </button>
    </div>
  );
}

export function InstellingenPage() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [buurtNotif, setBuurtNotif] = useState(true);
  const [aiHistory, setAiHistory] = useState(true);

  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Instellingen", current: true },
      ]}
      title="Instellingen"
      intro="Beheer uw voorkeuren voor notificaties, privacy en account."
    >
      {/* ── Account ── */}
      <SectionBlock title="Account">
        <DataRow label="Inlogmethode" value="DigiD (Substantieel)" />
        <DataRow label="Laatste inlog" value="6 maart 2026, 14:22" />
        <DataRow label="E-mailadres" value="j.devries@*****.nl" />
        <DataRow label="Telefoonnummer" value="06-****1234" />
      </SectionBlock>

      {/* ── Notificaties ── */}
      <SectionBlock title="Notificaties">
        <SettingToggle
          label="E-mailnotificaties"
          description="Ontvang een e-mail wanneer er een nieuw bericht in uw Berichtenbox staat"
          checked={emailNotif}
          onChange={setEmailNotif}
        />
        <SettingToggle
          label="SMS-notificaties"
          description="Ontvang een sms bij urgente berichten"
          checked={smsNotif}
          onChange={setSmsNotif}
        />
        <SettingToggle
          label="Push-notificaties"
          description="Ontvang meldingen in de MijnOverheid-app"
          checked={pushNotif}
          onChange={setPushNotif}
        />
        <SettingToggle
          label="Buurtberichten"
          description="Ontvang notificaties over vergunningen en meldingen in uw buurt"
          checked={buurtNotif}
          onChange={setBuurtNotif}
        />
      </SectionBlock>

      {/* ── AI Assistent ── */}
      <SectionBlock title="AI Assistent">
        <SettingToggle
          label="Gespreksgeschiedenis bewaren"
          description="Bewaar uw gesprekken met de AI Assistent voor toekomstige referentie"
          checked={aiHistory}
          onChange={setAiHistory}
        />
        <Paragraph
          style={{
            fontSize: "var(--rhc-text-sm)",
            color: "var(--color-text-secondary)",
            marginTop: "var(--rhc-space-3)",
          }}
        >
          De AI Assistent is een experimentele functie. Uw gesprekken worden
          niet gedeeld met derden.{" "}
          <Link href="#" style={{ fontSize: "var(--rhc-text-sm)" }}>
            Meer over privacy
          </Link>
        </Paragraph>
      </SectionBlock>

      {/* ── Privacy ── */}
      <SectionBlock title="Privacy">
        <Alert type="info" style={{ marginBottom: "var(--rhc-space-4)" }}>
          <Paragraph style={{ fontSize: "var(--rhc-text-sm)" }}>
            Uw gegevens worden verwerkt conform de Algemene Verordening
            Gegevensbescherming (AVG).
          </Paragraph>
        </Alert>
        <Paragraph
          style={{
            fontSize: "var(--rhc-text-sm)",
            color: "var(--color-text-secondary)",
          }}
        >
          U kunt een overzicht van uw gegevens opvragen of uw
          MijnOverheid-account deactiveren.{" "}
          <Link href="#" style={{ fontSize: "var(--rhc-text-sm)" }}>
            Gegevens opvragen
          </Link>
          {" · "}
          <Link
            href="#"
            style={{
              fontSize: "var(--rhc-text-sm)",
              color: "var(--rhc-red-700)",
            }}
          >
            Account deactiveren
          </Link>
        </Paragraph>
      </SectionBlock>
    </PageShell>
  );
}
