import { useState, useRef, useEffect } from "react";
import {
  Send,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  Info,
  X,
  Bot,
  Plus,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
} from "lucide-react";
import { Heading, Paragraph, Button, Link } from "./nlds";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  certainty?: "zeker" | "waarschijnlijk" | "onvoldoende_info";
  sources?: { label: string; url: string }[];
  timestamp: string;
}

function createWelcomeMessage(): Message {
  return {
    id: "welcome",
    role: "assistant",
    content:
      "Welkom bij de AI Assistent van MijnOmgeving. Deze assistent helpt u met vragen over uw berichten, toeslagen, belastingen en meer.\n\nWaarmee kan de assistent u vandaag helpen?",
    certainty: "zeker",
    timestamp: new Date().toLocaleTimeString("nl-NL", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

const SUGGESTED_PROMPTS = [
  "Wat is mijn WOZ-waarde?",
  "Hoe vraag ik zorgtoeslag aan?",
  "Wanneer moet ik aangifte doen?",
  "Welke vergunningen heb ik nodig?",
];

const DEMO_RESPONSES: Record<string, Omit<Message, "id" | "timestamp">> = {
  "Wat is mijn WOZ-waarde?": {
    role: "assistant",
    content:
      "De WOZ-waarde (Waardering Onroerende Zaken) is een schatting van de waarde van uw woning door de gemeente. Deze waarde wordt elk jaar opnieuw vastgesteld.\n\nDe WOZ-waarde is belangrijk omdat die wordt gebruikt voor:\n\n\u2022 De onroerendezaakbelasting (OZB)\n\u2022 Het eigenwoningforfait in uw belastingaangifte\n\u2022 De watersysteemheffing\n\nUw nieuwe WOZ-waarde voor 2026 is vastgesteld op \u20ac\u00a0385.000 (+4,2%).\n\nAls u het niet eens bent met deze waarde, kunt u binnen 6 weken bezwaar maken. De deadline is 16 april 2026.",
    certainty: "zeker",
    sources: [
      { label: "Gemeente Amsterdam", url: "#" },
      { label: "Belastingdienst.nl", url: "#" },
    ],
  },
  "Hoe vraag ik zorgtoeslag aan?": {
    role: "assistant",
    content:
      "Zorgtoeslag is een bijdrage in de kosten van uw zorgverzekering. Of u recht heeft, hangt af van uw inkomen en vermogen.\n\nZo vraagt u zorgtoeslag aan:\n\n\u2022 Ga naar Mijn Toeslagen op toeslagen.nl\n\u2022 Log in met uw DigiD\n\u2022 Kies \u2018Zorgtoeslag aanvragen\u2019\n\u2022 Vul uw gegevens en geschat jaarinkomen in\n\nOp basis van de beschikbare gegevens heeft u waarschijnlijk recht op zorgtoeslag. Uw geschatte inkomen valt binnen de toeslaggrens.",
    certainty: "waarschijnlijk",
    sources: [
      { label: "Toeslagen.nl", url: "#" },
      { label: "Rijksoverheid.nl", url: "#" },
    ],
  },
  "Wanneer moet ik aangifte doen?": {
    role: "assistant",
    content:
      "De deadline voor de belastingaangifte 2025 is 1 mei 2026. U kunt aangifte doen vanaf 1 maart 2026.\n\nBelangrijke data:\n\n\u2022 1 maart 2026 \u2014 Start aangifteperiode\n\u2022 1 mei 2026 \u2014 Deadline aangifte\n\u2022 Juli 2026 \u2014 Verwachte voorlopige aanslag\n\nU kunt aangifte doen via Mijn Belastingdienst met uw DigiD. Veel gegevens zijn al vooraf ingevuld.",
    certainty: "zeker",
    sources: [{ label: "Belastingdienst.nl", url: "#" }],
  },
  "Welke vergunningen heb ik nodig?": {
    role: "assistant",
    content:
      "Welke vergunningen u nodig heeft, hangt af van uw situatie. De meest voorkomende vergunningen zijn:\n\n\u2022 Omgevingsvergunning (bouwen, verbouwen, slopen)\n\u2022 Evenementenvergunning\n\u2022 Parkeervergunning\n\u2022 Kapvergunning\n\nVoor meer specifieke informatie is het raadzaam uw situatie te beschrijven, of contact op te nemen met uw gemeente. Via het Omgevingsloket kunt u controleren of u een vergunning nodig heeft.",
    certainty: "waarschijnlijk",
    sources: [
      { label: "Omgevingsloket.nl", url: "#" },
      { label: "Gemeente Amsterdam", url: "#" },
    ],
  },
};

const DEFAULT_RESPONSE: Omit<Message, "id" | "timestamp"> = {
  role: "assistant",
  content:
    "Op basis van de beschikbare informatie kan de assistent het volgende melden. Voor een volledig antwoord op uw specifieke situatie is het raadzaam contact op te nemen met de betreffende instantie.",
  certainty: "waarschijnlijk",
  sources: [{ label: "Rijksoverheid.nl", url: "#" }],
};

function CertaintyLabel({
  certainty,
}: {
  certainty: "zeker" | "waarschijnlijk" | "onvoldoende_info";
}) {
  const map = {
    zeker: {
      label: "Zeker",
      color: "var(--rhc-green-700)",
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
    },
    waarschijnlijk: {
      label: "Waarschijnlijk",
      color: "var(--rhc-orange-700)",
      icon: <Info className="w-3.5 h-3.5" />,
    },
    onvoldoende_info: {
      label: "Onvoldoende info",
      color: "var(--rhc-red-700)",
      icon: <AlertTriangle className="w-3.5 h-3.5" />,
    },
  };
  const c = map[certainty];
  return (
    <span
      className="inline-flex items-center"
      style={{
        fontSize: "var(--rhc-text-xs)",
        gap: 4,
        color: c.color,
        fontFamily: "var(--rhc-font-sans)",
      }}
    >
      {c.icon}
      {c.label}
    </span>
  );
}

function TypingIndicator() {
  return (
    <div
      style={{
        borderLeft: "3px solid var(--color-text-brand)",
        paddingLeft: "var(--rhc-space-4)",
      }}
    >
      <div className="rhc-typing-indicator">
        <div className="rhc-typing-indicator__dot" />
        <div className="rhc-typing-indicator__dot" />
        <div className="rhc-typing-indicator__dot" />
      </div>
    </div>
  );
}

interface AIChatProps {
  onClose?: () => void;
}

export function AIChat({ onClose }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([createWelcomeMessage()]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [feedbacks, setFeedbacks] = useState<Record<string, "up" | "down">>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [disclaimerExpanded, setDisclaimerExpanded] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const container = messagesEndRef.current?.parentElement;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 96) + "px";
  }, [input]);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date().toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setIsTyping(true);
    setTimeout(() => {
      const response = DEMO_RESPONSES[messageText] || DEFAULT_RESPONSE;
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        ...response,
        timestamp: new Date().toLocaleTimeString("nl-NL", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 1500);
  };

  const handleCopy = async (msgId: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (msgId: string, type: "up" | "down") => {
    setFeedbacks((prev) => {
      const next = { ...prev };
      if (next[msgId] === type) {
        delete next[msgId];
      } else {
        next[msgId] = type;
      }
      return next;
    });
  };

  const handleNewConversation = () => {
    setMessages([createWelcomeMessage()]);
    setFeedbacks({});
    setCopiedId(null);
    setIsTyping(false);
    setInput("");
    setDisclaimerExpanded(true);
  };

  const hasUserMessages = messages.some((m) => m.role === "user");

  return (
    <div
      className="h-full flex flex-col"
      style={{
        width: "100%",
        fontFamily: "var(--rhc-font-sans)",
      }}
    >
      {/* Header */}
      <div
        className="shrink-0"
        style={{
          padding: "var(--rhc-space-4)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="flex items-center justify-between">
          <div
            className="flex items-center"
            style={{ gap: "var(--rhc-space-2)" }}
          >
            <Bot
              className="w-5 h-5"
              style={{ color: "var(--color-text-brand)" }}
            />
            <Heading level={2} style={{ fontSize: "var(--rhc-text-lg)" }}>
              AI Assistent
            </Heading>
          </div>
          <div
            className="flex items-center"
            style={{ gap: "var(--rhc-space-2)" }}
          >
            <button
              onClick={handleNewConversation}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--color-text-link)",
                fontFamily: "var(--rhc-font-sans)",
                fontSize: "var(--rhc-text-sm)",
                textDecoration: "underline",
                textUnderlineOffset: 2,
                padding: "var(--rhc-space-1) var(--rhc-space-2)",
                minHeight: 44,
              }}
            >
              <Plus className="w-4 h-4" />
              Nieuw gesprek
            </button>
            {onClose && (
              <Button
                appearance="subtle"
                icon
                onClick={onClose}
                aria-label="Sluiten"
                style={{ padding: 6, minWidth: 44, minHeight: 44 }}
              >
                <X className="w-5 h-5" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      {disclaimerExpanded ? (
        <div
          className="shrink-0"
          style={{
            padding: "var(--rhc-space-2) var(--rhc-space-4)",
            borderBottom: "1px solid var(--color-border)",
            background: "var(--color-feedback-warning-bg)",
            borderLeft: "3px solid var(--rhc-orange-700)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--rhc-space-2)",
          }}
        >
          <Paragraph
            style={{
              fontSize: "var(--rhc-text-xs)",
              color: "var(--rhc-orange-700)",
            }}
          >
            Dit is een AI-assistent. Antwoorden kunnen onnauwkeurig zijn.
            Controleer informatie altijd bij de officiële bron.
          </Paragraph>
          <button
            onClick={() => setDisclaimerExpanded(false)}
            aria-label="Sluiten"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--rhc-orange-700)",
              padding: "var(--rhc-space-1)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div
          className="shrink-0"
          style={{
            padding: "var(--rhc-space-1) var(--rhc-space-4)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <Paragraph
            style={{
              fontSize: "var(--rhc-text-xs)",
              color: "var(--color-text-secondary)",
            }}
          >
            AI-gegenereerd · Controleer bij de bron
          </Paragraph>
        </div>
      )}

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto"
        style={{
          padding: "var(--rhc-space-4)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--rhc-space-5)",
        }}
      >
        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.role === "assistant" ? (
              <div
                style={{
                  borderLeft: "3px solid var(--color-text-brand)",
                  paddingLeft: "var(--rhc-space-4)",
                }}
              >
                <div
                  style={{
                    fontSize: "var(--rhc-text-sm)",
                    lineHeight: "var(--rhc-leading-normal)",
                    color: "var(--color-text)",
                  }}
                >
                  {msg.content.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < msg.content.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>

                <div
                  className="flex flex-wrap items-center"
                  style={{
                    marginTop: "var(--rhc-space-3)",
                    gap: "var(--rhc-space-3)",
                  }}
                >
                  {msg.certainty && (
                    <CertaintyLabel certainty={msg.certainty} />
                  )}
                  {msg.sources?.map((src) => (
                    <Link
                      key={src.label}
                      href={src.url}
                      style={{
                        fontSize: "var(--rhc-text-xs)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <ExternalLink className="w-3 h-3" />
                      {src.label}
                    </Link>
                  ))}

                  <div
                    className="inline-flex items-center"
                    style={{
                      gap: "var(--rhc-space-1)",
                      marginLeft: "auto",
                    }}
                  >
                    {msg.id !== "welcome" && (
                      <>
                        <button
                          onClick={() => handleFeedback(msg.id, "up")}
                          aria-label="Nuttig"
                          title="Nuttig"
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "var(--rhc-space-1)",
                            color:
                              feedbacks[msg.id] === "up"
                                ? "var(--rhc-green-700)"
                                : "var(--color-text-secondary)",
                            display: "flex",
                            alignItems: "center",
                            minWidth: 28,
                            minHeight: 28,
                            justifyContent: "center",
                          }}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleFeedback(msg.id, "down")}
                          aria-label="Niet nuttig"
                          title="Niet nuttig"
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "var(--rhc-space-1)",
                            color:
                              feedbacks[msg.id] === "down"
                                ? "var(--rhc-red-700)"
                                : "var(--color-text-secondary)",
                            display: "flex",
                            alignItems: "center",
                            minWidth: 28,
                            minHeight: 28,
                            justifyContent: "center",
                          }}
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleCopy(msg.id, msg.content)}
                          aria-label="Kopieer"
                          title="Kopieer"
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "var(--rhc-space-1)",
                            color:
                              copiedId === msg.id
                                ? "var(--rhc-green-700)"
                                : "var(--color-text-secondary)",
                            display: "flex",
                            alignItems: "center",
                            minWidth: 28,
                            minHeight: 28,
                            justifyContent: "center",
                          }}
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </>
                    )}
                    <Paragraph
                      style={{
                        color: "var(--color-text-secondary)",
                        fontSize: "var(--rhc-text-xs)",
                      }}
                    >
                      {msg.timestamp}
                    </Paragraph>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ maxWidth: "85%" }}>
                  <div
                    style={{
                      fontSize: "var(--rhc-text-sm)",
                      lineHeight: "var(--rhc-leading-normal)",
                      color: "var(--color-text)",
                      background: "var(--color-surface-tinted)",
                      border: "1px solid var(--rhc-blue-200)",
                      padding: "var(--rhc-space-3) var(--rhc-space-4)",
                    }}
                  >
                    {msg.content}
                  </div>
                  <Paragraph
                    style={{
                      color: "var(--color-text-secondary)",
                      fontSize: "var(--rhc-text-xs)",
                      marginTop: "var(--rhc-space-1)",
                      textAlign: "right",
                    }}
                  >
                    {msg.timestamp}
                  </Paragraph>
                </div>
              </div>
            )}
          </div>
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts */}
      {!hasUserMessages && !isTyping && (
        <div
          className="shrink-0"
          style={{
            padding: "0 var(--rhc-space-4) var(--rhc-space-3)",
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--rhc-space-2)",
          }}
        >
          {SUGGESTED_PROMPTS.map((prompt) => (
            <Button
              key={prompt}
              appearance="secondary-action"
              onClick={() => handleSend(prompt)}
              style={{
                fontSize: "var(--rhc-text-xs)",
                padding: "var(--rhc-space-2) var(--rhc-space-3)",
                minHeight: 36,
                fontWeight: 400,
              }}
            >
              {prompt}
            </Button>
          ))}
        </div>
      )}

      {/* Composer */}
      <div
        className="shrink-0"
        style={{
          padding: "var(--rhc-space-3) var(--rhc-space-4)",
          borderTop: "1px solid var(--color-border)",
          background: "var(--color-surface)",
        }}
      >
        <div className="flex items-end" style={{ gap: "var(--rhc-space-2)" }}>
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "flex-end",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--rhc-radius-sm)",
              background: "var(--rhc-white, #fff)",
              minHeight: 44,
              overflow: "hidden",
            }}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Stel uw vraag..."
              rows={1}
              disabled={isTyping}
              style={{
                flex: 1,
                resize: "none",
                maxHeight: 96,
                minHeight: 42,
                border: "none",
                outline: "none",
                padding: "10px 12px",
                fontFamily: "var(--rhc-font-sans)",
                fontSize: "var(--rhc-text-sm)",
                lineHeight: "var(--rhc-leading-normal)",
                color: "var(--color-text)",
                background: "transparent",
              }}
            />
          </div>

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            aria-label="Verstuur bericht"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              background:
                input.trim() && !isTyping
                  ? "var(--rhc-blue-800)"
                  : "var(--color-border)",
              color: "var(--rhc-white)",
              border: "none",
              cursor: input.trim() && !isTyping ? "pointer" : "not-allowed",
              flexShrink: 0,
            }}
          >
            <Send className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
