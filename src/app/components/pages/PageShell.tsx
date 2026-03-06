import { BreadcrumbNav, Heading, Paragraph } from "../nlds";

interface PageShellProps {
  breadcrumbs: { label: string; href?: string; current?: boolean }[];
  title: string;
  intro?: string;
  children: React.ReactNode;
}

export function PageShell({
  breadcrumbs,
  title,
  intro,
  children,
}: PageShellProps) {
  return (
    <div style={{ background: "var(--color-surface)" }}>
      <div
        style={{
          padding: "var(--rhc-space-8) var(--rhc-space-section)",
          maxWidth: 720,
        }}
      >
        <BreadcrumbNav
          items={breadcrumbs}
          style={{ marginBottom: "var(--rhc-space-4)" }}
        />

        <Heading level={1} style={{ marginBottom: "var(--rhc-space-4)" }}>
          {title}
        </Heading>

        {intro && (
          <Paragraph
            lead
            style={{
              marginBottom: "var(--rhc-space-8)",
              color: "var(--color-text-secondary)",
            }}
          >
            {intro}
          </Paragraph>
        )}

        {children}
      </div>
    </div>
  );
}

/* ── Reusable data row component ── */

interface DataRowProps {
  label: string;
  value: React.ReactNode;
}

export function DataRow({ label, value }: DataRowProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: "var(--rhc-space-4)",
        padding: "var(--rhc-space-3) 0",
        borderBottom: "1px solid var(--color-border-subtle)",
        fontFamily: "var(--rhc-font-sans)",
        fontSize: "var(--rhc-text-sm)",
      }}
    >
      <span
        style={{
          color: "var(--color-text-secondary)",
          minWidth: 140,
          flexShrink: 0,
        }}
      >
        {label}
      </span>
      <span style={{ color: "var(--color-text)", textAlign: "right" }}>
        {value}
      </span>
    </div>
  );
}

/* ── Section block ── */

interface SectionBlockProps {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export function SectionBlock({ title, children, action }: SectionBlockProps) {
  return (
    <section style={{ marginBottom: "var(--rhc-space-10)" }}>
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: "var(--rhc-space-4)" }}
      >
        <Heading level={2}>{title}</Heading>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ── Message row (for berichtenbox) ── */

interface MessageRowProps {
  sender: string;
  subject: string;
  date: string;
  unread?: boolean;
  onClick?: () => void;
  isFirst?: boolean;
}

export function MessageRow({
  sender,
  subject,
  date,
  unread,
  onClick,
  isFirst,
}: MessageRowProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--rhc-space-2)",
        padding: "var(--rhc-space-4) 0",
        textDecoration: "none",
        color: "inherit",
        borderTop: isFirst ? "1px solid var(--color-border)" : "none",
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
      <span
        style={{
          fontWeight: unread ? 700 : 400,
          color: "var(--color-text)",
          fontSize: "var(--rhc-text-sm)",
          minWidth: 140,
        }}
      >
        {unread && (
          <span
            style={{
              display: "inline-block",
              width: 8,
              height: 8,
              borderRadius: "var(--rhc-radius-full)",
              background: "var(--rhc-blue-700)",
              marginRight: "var(--rhc-space-2)",
              verticalAlign: "middle",
            }}
          />
        )}
        {sender}
      </span>
      <span
        style={{
          color: "var(--color-text)",
          fontSize: "var(--rhc-text-sm)",
          flex: 1,
          fontWeight: unread ? 600 : 400,
        }}
      >
        {subject}
      </span>
      <span
        style={{
          color: "var(--color-text-secondary)",
          fontSize: "var(--rhc-text-sm)",
          whiteSpace: "nowrap",
          marginLeft: "auto",
        }}
      >
        {date}
      </span>
    </button>
  );
}

/* ── Status badge ── */

interface StatusBadgeProps {
  status: "actief" | "afgerond" | "wachtend" | "aandacht";
  label: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const colors: Record<string, { bg: string; text: string }> = {
    actief: {
      bg: "var(--color-feedback-info-bg)",
      text: "var(--rhc-blue-700)",
    },
    afgerond: {
      bg: "var(--color-feedback-success-bg)",
      text: "var(--rhc-green-700)",
    },
    wachtend: {
      bg: "var(--color-feedback-warning-bg)",
      text: "var(--rhc-orange-700)",
    },
    aandacht: {
      bg: "var(--color-feedback-error-bg)",
      text: "var(--rhc-red-700)",
    },
  };
  const c = colors[status] || colors.actief;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 10px",
        fontSize: "var(--rhc-text-xs)",
        fontWeight: 600,
        fontFamily: "var(--rhc-font-sans)",
        background: c.bg,
        color: c.text,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

/* ── Link card (for domain overview) ── */

interface LinkCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
  external?: boolean;
}

export function LinkCard({
  icon,
  title,
  description,
  href = "#",
  external,
}: LinkCardProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--rhc-space-4)",
        padding: "var(--rhc-space-4)",
        textDecoration: "none",
        color: "inherit",
        border: "1px solid var(--color-border-subtle)",
        background: "var(--color-surface)",
        transition: "box-shadow 0.15s ease, border-color 0.15s ease",
        minHeight: 44,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--rhc-shadow-md)";
        e.currentTarget.style.borderColor = "var(--color-border)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "var(--color-border-subtle)";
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
          color: "var(--rhc-blue-800)",
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span
          style={{
            display: "block",
            fontWeight: 700,
            color: "var(--color-text)",
            fontSize: "var(--rhc-text-base)",
            fontFamily: "var(--rhc-font-sans)",
          }}
        >
          {title}
        </span>
        <span
          style={{
            display: "block",
            color: "var(--color-text-secondary)",
            fontSize: "var(--rhc-text-sm)",
            fontFamily: "var(--rhc-font-sans)",
            marginTop: 2,
          }}
        >
          {description}
        </span>
      </span>
    </a>
  );
}
