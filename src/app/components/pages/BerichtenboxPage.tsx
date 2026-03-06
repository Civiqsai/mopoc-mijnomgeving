import { useState } from "react";
import { Filter } from "lucide-react";
import { Paragraph, Link, Button } from "../nlds";
import { PageShell, MessageRow, SectionBlock } from "./PageShell";

const messages = [
  {
    id: "1",
    sender: "Gemeente Utrecht",
    subject: "Update: Uw klacht bij gemeente Utrecht",
    date: "18/06/2024",
    unread: true,
  },
  {
    id: "2",
    sender: "RDW",
    subject: "Herinnering APK-keuring",
    date: "01/06/2024",
    unread: true,
  },
  {
    id: "3",
    sender: "Gemeente Den Haag",
    subject: "Vergunning uitbouw achter – besluit",
    date: "01/05/2024",
    unread: true,
  },
  {
    id: "4",
    sender: "Pensioenfonds ABP",
    subject: "Uw jaarlijkse pensioenoverzicht 2024",
    date: "03/03/2024",
    unread: false,
  },
  {
    id: "5",
    sender: "Belastingdienst",
    subject: "Voorlopige aanslag inkomstenbelasting 2024",
    date: "15/02/2024",
    unread: false,
  },
  {
    id: "6",
    sender: "SVB",
    subject: "Overzicht AOW-opbouw",
    date: "01/02/2024",
    unread: false,
  },
  {
    id: "7",
    sender: "DUO",
    subject: "Bevestiging terugbetaling studieschuld",
    date: "15/01/2024",
    unread: false,
  },
  {
    id: "8",
    sender: "CAK",
    subject: "Vaststelling eigen bijdrage Wmo 2024",
    date: "10/01/2024",
    unread: false,
  },
  {
    id: "9",
    sender: "UWV",
    subject: "Statusupdate werkloosheidsuitkering",
    date: "02/01/2024",
    unread: false,
  },
  {
    id: "10",
    sender: "Waterschapsbedrijf",
    subject: "Aanslag zuiveringsheffing 2024",
    date: "22/12/2023",
    unread: false,
  },
];

type FilterType = "alle" | "ongelezen" | "gelezen";

export function BerichtenboxPage() {
  const [filter, setFilter] = useState<FilterType>("alle");

  const filtered = messages.filter((m) => {
    if (filter === "ongelezen") return m.unread;
    if (filter === "gelezen") return !m.unread;
    return true;
  });

  const unreadCount = messages.filter((m) => m.unread).length;

  return (
    <PageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Berichtenbox", current: true },
      ]}
      title="Berichtenbox"
      intro={`U heeft ${unreadCount} ongelezen ${unreadCount === 1 ? "bericht" : "berichten"} en ${messages.length} berichten in totaal.`}
    >
      <SectionBlock title="Berichten">
        {/* Filter buttons */}
        <div
          className="flex items-center flex-wrap"
          style={{
            gap: "var(--rhc-space-2)",
            marginBottom: "var(--rhc-space-4)",
          }}
        >
          <Filter
            className="w-4 h-4"
            style={{ color: "var(--color-text-secondary)" }}
          />
          {(["alle", "ongelezen", "gelezen"] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "var(--rhc-space-1) var(--rhc-space-3)",
                fontSize: "var(--rhc-text-sm)",
                fontFamily: "var(--rhc-font-sans)",
                border: "1px solid",
                borderColor:
                  filter === f ? "var(--rhc-blue-800)" : "var(--color-border)",
                background:
                  filter === f
                    ? "var(--color-surface-tinted)"
                    : "var(--color-surface)",
                color:
                  filter === f
                    ? "var(--color-text-brand)"
                    : "var(--color-text)",
                cursor: "pointer",
                fontWeight: filter === f ? 700 : 400,
                minHeight: 32,
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === "ongelezen" && ` (${unreadCount})`}
            </button>
          ))}
        </div>

        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {filtered.map((msg, i) => (
            <li key={msg.id}>
              <MessageRow
                sender={msg.sender}
                subject={msg.subject}
                date={msg.date}
                unread={msg.unread}
                isFirst={i === 0}
              />
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <Paragraph
            style={{
              color: "var(--color-text-secondary)",
              padding: "var(--rhc-space-8) 0",
              textAlign: "center",
            }}
          >
            Geen berichten gevonden met dit filter.
          </Paragraph>
        )}
      </SectionBlock>

      <Paragraph
        style={{
          fontSize: "var(--rhc-text-sm)",
          color: "var(--color-text-secondary)",
        }}
      >
        Berichten worden 2 jaar bewaard. Na deze periode worden berichten
        automatisch verwijderd. <Link href="#">Meer informatie</Link>
      </Paragraph>
    </PageShell>
  );
}
