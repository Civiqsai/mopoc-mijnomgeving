import {
  ChevronRight,
  ChevronDown,
  User,
  Euro,
  Briefcase,
  Heart,
  Home,
  Car,
  GraduationCap,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Heading, Paragraph, Link, Separator } from "./nlds";

interface RecentMessage {
  id: string;
  sender: string;
  description: string;
  date: string;
}

const recentMessages: RecentMessage[] = [
  {
    id: "1",
    sender: "Gemeente Utrecht",
    description: "Update: Uw klacht bij gemeente Utrecht",
    date: "18/06/2024",
  },
  {
    id: "2",
    sender: "RDW",
    description: "Herinnering APK",
    date: "01/06/2024",
  },
  {
    id: "3",
    sender: "Gemeente Den Haag",
    description: "Vergunning uitbouw achter",
    date: "01/05/2024",
  },
  {
    id: "4",
    sender: "Pensioenfonds",
    description: "Uw pensioenoverzicht",
    date: "03/03/2024",
  },
];

interface DomainItem {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  iconColor: string;
}

const domainItems: DomainItem[] = [
  {
    id: "identiteit",
    label: "Identiteit",
    description: "Uw gegevens, familie en identiteitsbewijzen",
    icon: <User className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
  {
    id: "financien",
    label: "Financiën",
    description: "Uw inkomen, toeslagen, bijdragen en belastingen",
    icon: <Euro className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
  {
    id: "werk",
    label: "Werk",
    description: "Uw pensioen, arbeidsgegevens en uitkeringen",
    icon: <Briefcase className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
  {
    id: "gezondheid",
    label: "Gezondheid",
    description: "Donorregister en Persoonsgebonden budget",
    icon: <Heart className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
  {
    id: "wonen",
    label: "Wonen",
    description: "Uw energielabel, kadastrale- en WOZ-gegevens",
    icon: <Home className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
  {
    id: "vervoer",
    label: "Vervoer",
    description: "Uw voertuigen",
    icon: <Car className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
  {
    id: "onderwijs",
    label: "Onderwijs",
    description: "Uw diploma's en studiefinanciering / studieschuld",
    icon: <GraduationCap className="w-5 h-5" />,
    iconColor: "var(--rhc-blue-800)",
  },
];

const faqs = [
  {
    id: "1",
    question: "Van welke organisaties kan ik berichten digitaal ontvangen?",
  },
  { id: "2", question: "Wie heeft toegang tot mijn gegevens in MijnOverheid?" },
  { id: "3", question: "Ik wil mijn account opzeggen. Kan dat?" },
];

export function CenterCockpit() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <div style={{ background: "var(--color-surface)" }}>
      <div
        style={{
          padding: "var(--rhc-space-8) var(--rhc-space-section)",
          maxWidth: 720,
        }}
      >
        <Heading level={1} style={{ marginBottom: "var(--rhc-space-8)" }}>
          Welkom Jan de Vries
        </Heading>

        {/* Recent */}
        <section style={{ marginBottom: "var(--rhc-space-10)" }}>
          <Heading level={2} style={{ marginBottom: "var(--rhc-space-4)" }}>
            Recent
          </Heading>

          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {recentMessages.map((msg, i) => (
              <li key={msg.id}>
                <button
                  onClick={() => navigate("/berichtenbox")}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "var(--rhc-space-2)",
                    padding: "var(--rhc-space-4) 0",
                    textDecoration: "none",
                    color: "inherit",
                    borderTop:
                      i === 0 ? "1px solid var(--color-border)" : "none",
                    borderBottom: "1px solid var(--color-border)",
                    borderLeft: "none",
                    borderRight: "none",
                    minHeight: 44,
                    width: "100%",
                    background: "none",
                    cursor: "pointer",
                    fontFamily: "var(--rhc-font-sans)",
                    textAlign: "left",
                  }}
                >
                  <Paragraph
                    style={{
                      fontWeight: 700,
                      color: "var(--color-text)",
                      fontSize: "var(--rhc-text-sm)",
                      minWidth: 140,
                    }}
                  >
                    {msg.sender}
                  </Paragraph>
                  <Paragraph
                    style={{
                      color: "var(--color-text)",
                      fontSize: "var(--rhc-text-sm)",
                      flex: 1,
                    }}
                  >
                    {msg.description}
                  </Paragraph>
                  <span
                    className="flex items-center"
                    style={{ gap: "var(--rhc-space-2)", marginLeft: "auto" }}
                  >
                    <Paragraph
                      style={{
                        color: "var(--color-text-secondary)",
                        fontSize: "var(--rhc-text-sm)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {msg.date}
                    </Paragraph>
                    <ChevronRight
                      className="w-4 h-4"
                      style={{ color: "var(--color-text-secondary)" }}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Wat kan ik waar vinden? */}
        <section style={{ marginBottom: "var(--rhc-space-10)" }}>
          <Heading level={2} style={{ marginBottom: "var(--rhc-space-4)" }}>
            Wat kan ik waar vinden?
          </Heading>

          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {domainItems.map((item, i) => (
              <li key={item.id}>
                <button
                  onClick={() => navigate(`/${item.id}`)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--rhc-space-4)",
                    padding: "var(--rhc-space-4) 0",
                    textDecoration: "none",
                    color: "inherit",
                    minHeight: 52,
                    width: "100%",
                    background: "none",
                    borderTop:
                      i === 0 ? "1px solid var(--color-border)" : "none",
                    borderBottom: "1px solid var(--color-border)",
                    borderLeft: "none",
                    borderRight: "none",
                    cursor: "pointer",
                    fontFamily: "var(--rhc-font-sans)",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 40,
                      height: 40,
                      borderRadius: "var(--rhc-radius-full)",
                      background: "var(--color-surface-tinted)",
                      color: item.iconColor,
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </span>

                  <span style={{ flex: 1, minWidth: 0 }}>
                    <Paragraph
                      style={{
                        fontWeight: 700,
                        color: "var(--color-text)",
                        fontSize: "var(--rhc-text-base)",
                      }}
                    >
                      {item.label}
                    </Paragraph>
                    <Paragraph
                      style={{
                        color: "var(--color-text-secondary)",
                        fontSize: "var(--rhc-text-sm)",
                      }}
                    >
                      {item.description}
                    </Paragraph>
                  </span>

                  <ChevronRight
                    className="w-5 h-5 shrink-0"
                    style={{ color: "var(--color-text-secondary)" }}
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Veelgestelde vragen */}
        <section style={{ marginBottom: "var(--rhc-space-10)" }}>
          <Heading level={2} style={{ marginBottom: "var(--rhc-space-4)" }}>
            Veelgestelde vragen
          </Heading>

          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {faqs.map((faq) => (
              <li
                key={faq.id}
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--rhc-space-3)",
                    width: "100%",
                    padding: "var(--rhc-space-4) 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "var(--rhc-font-sans)",
                    fontSize: "var(--rhc-text-base)",
                    color: "var(--color-text)",
                    minHeight: 44,
                  }}
                  aria-expanded={openFaq === faq.id}
                >
                  <ChevronDown
                    className="w-4 h-4 shrink-0"
                    style={{
                      color: "var(--color-text-link)",
                      transform:
                        openFaq === faq.id ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                  <span>{faq.question}</span>
                </button>
                {openFaq === faq.id && (
                  <div
                    style={{
                      padding: "0 0 var(--rhc-space-4) var(--rhc-space-8)",
                    }}
                  >
                    <Paragraph
                      style={{
                        color: "var(--color-text-secondary)",
                        fontSize: "var(--rhc-text-sm)",
                      }}
                    >
                      Hier vindt u binnenkort meer informatie over dit
                      onderwerp. Neem contact op via 1400 voor directe hulp.
                    </Paragraph>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "var(--rhc-space-4)" }}>
            <Link href="#" style={{ fontSize: "var(--rhc-text-sm)" }}>
              Bekijk alle veelgestelde vragen →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
