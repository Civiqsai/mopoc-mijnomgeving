/**
 * NL Design System – React Components
 * Template: Rijkshuisstijl Community "Mijn Omgeving"
 */
import React from "react";
import "./tokens.css";
import "./components.css";

/* ===== Heading ===== */
interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level: 1 | 2 | 3 | 4 | 5 | 6;
}
export function Heading({
  level,
  className = "",
  children,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  const cls = level <= 3 ? `utrecht-heading-${level}` : `utrecht-heading-3`;
  return React.createElement(
    Tag,
    { className: `${cls} ${className}`.trim(), ...props },
    children,
  );
}

/* ===== Paragraph ===== */
interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
  small?: boolean;
  lead?: boolean;
}
export function Paragraph({
  small,
  lead,
  className = "",
  children,
  ...props
}: ParagraphProps) {
  const cls = [
    "utrecht-paragraph",
    small && "utrecht-paragraph--small",
    lead && "utrecht-paragraph--lead",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <p className={cls} {...props}>
      {children}
    </p>
  );
}

/* ===== Button ===== */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  appearance?: "primary-action" | "secondary-action" | "subtle";
  icon?: boolean;
}
export function Button({
  appearance = "primary-action",
  icon,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const cls = [
    "utrecht-button",
    `utrecht-button--${appearance}`,
    icon && "utrecht-button--icon",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

/* ===== Link ===== */
interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  external?: boolean;
}
export function Link({
  external,
  className = "",
  children,
  ...props
}: LinkProps) {
  return (
    <a
      className={`utrecht-link ${className}`.trim()}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

/* ===== BadgeCounter ===== */
interface BadgeCounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number | string;
  variant?: "error" | "warning" | "info" | "success" | "neutral";
}
export function BadgeCounter({
  value,
  variant = "error",
  className = "",
  ...props
}: BadgeCounterProps) {
  return (
    <span
      className={`utrecht-badge-counter utrecht-badge-counter--${variant} ${className}`.trim()}
      {...props}
    >
      {value}
    </span>
  );
}

/* ===== Alert ===== */
interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  type: "info" | "warning" | "error" | "ok";
  icon?: React.ReactNode;
}
export function Alert({
  type,
  icon,
  className = "",
  children,
  ...props
}: AlertProps) {
  return (
    <div
      className={`utrecht-alert utrecht-alert--${type} ${className}`.trim()}
      role={type === "error" ? "alert" : "status"}
      {...props}
    >
      {icon && <div className="utrecht-alert__icon">{icon}</div>}
      <div className="utrecht-alert__message">{children}</div>
    </div>
  );
}

/* ===== Separator ===== */
export function Separator({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHRElement>) {
  return <hr className={`utrecht-separator ${className}`.trim()} {...props} />;
}

/* ===== BreadcrumbNav ===== */
interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}
interface BreadcrumbNavProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
}
export function BreadcrumbNav({
  items,
  className = "",
  ...props
}: BreadcrumbNavProps) {
  return (
    <nav
      className={`utrecht-breadcrumb-nav ${className}`.trim()}
      aria-label="Kruimelpad"
      {...props}
    >
      <ol className="utrecht-breadcrumb-nav__list">
        {items.map((item, i) => (
          <li key={item.label} className="utrecht-breadcrumb-nav__item">
            {i > 0 && (
              <span
                className="utrecht-breadcrumb-nav__separator"
                aria-hidden="true"
              >
                /
              </span>
            )}
            {item.current ? (
              <span
                className="utrecht-breadcrumb-nav__link utrecht-breadcrumb-nav__link--current"
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <a
                className="utrecht-breadcrumb-nav__link"
                href={item.href || "#"}
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ===== PageHeader ===== */
export function PageHeader({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <header className={`utrecht-page-header ${className}`.trim()} {...props}>
      {children}
    </header>
  );
}

/* ===== NavBar ===== */
interface NavBarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}
interface NavBarProps extends React.HTMLAttributes<HTMLElement> {
  items: NavBarItem[];
}
export function NavBar({ items, className = "", ...props }: NavBarProps) {
  return (
    <nav
      className={`rhc-nav-bar ${className}`.trim()}
      aria-label="Hoofdnavigatie"
      {...props}
    >
      <ul className="rhc-nav-bar__list">
        {items.map((item) => (
          <li key={item.id} className="rhc-nav-bar__item">
            <button
              className={`rhc-nav-bar__link ${item.active ? "rhc-nav-bar__link--active" : ""}`}
              onClick={item.onClick}
              aria-current={item.active ? "page" : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ===== Sidenav ===== */
interface SidenavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  current?: boolean;
  onClick?: () => void;
}
interface SidenavGroupProps {
  label?: string;
  items: SidenavItem[];
}
interface SidenavProps extends React.HTMLAttributes<HTMLElement> {
  groups: SidenavGroupProps[];
}
export function Sidenav({ groups, className = "", ...props }: SidenavProps) {
  return (
    <nav
      className={`utrecht-sidenav ${className}`.trim()}
      aria-label="Navigatie"
      {...props}
    >
      {groups.map((group, gi) => (
        <div key={gi}>
          {group.label && (
            <p
              style={{
                fontSize: "var(--rhc-text-xs)",
                textTransform: "uppercase",
                letterSpacing: "var(--rhc-tracking-caps)",
                color: "var(--color-text-secondary)",
                padding:
                  "var(--rhc-space-4) var(--rhc-space-4) var(--rhc-space-2)",
                margin: 0,
                fontFamily: "var(--rhc-font-sans)",
                fontWeight: 600,
              }}
            >
              {group.label}
            </p>
          )}
          <ul className="utrecht-sidenav__list">
            {group.items.map((item) => (
              <li key={item.id} className="utrecht-sidenav__item">
                <button
                  className={`utrecht-sidenav__link ${item.current ? "utrecht-sidenav__link--current" : ""}`}
                  onClick={item.onClick}
                  aria-current={item.current ? "page" : undefined}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                  }}
                >
                  {item.icon && (
                    <span style={{ flexShrink: 0, display: "flex" }}>
                      {item.icon}
                    </span>
                  )}
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/* ===== Textbox ===== */
export function Textbox({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`utrecht-textbox ${className}`.trim()} {...props} />;
}

/* ===== Textarea ===== */
export function Textarea({
  className = "",
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea className={`utrecht-textarea ${className}`.trim()} {...props} />
  );
}

/* ===== Rijkslint ===== */
const RIJKSLINT_COLORS = [
  "#154273",
  "#01689b",
  "#39870c",
  "#ffb612",
  "#e17000",
  "#d52b1e",
  "#a90061",
  "#42145f",
];
export function Rijkslint() {
  return (
    <div className="rhc-rijkslint" aria-hidden="true">
      {RIJKSLINT_COLORS.map((c) => (
        <div
          key={c}
          className="rhc-rijkslint__stripe"
          style={{ backgroundColor: c }}
        />
      ))}
    </div>
  );
}

/* ===== Footer ===== */
interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}
interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  columns: FooterColumn[];
  copyright?: string;
}
export function Footer({
  columns,
  copyright,
  className = "",
  ...props
}: FooterProps) {
  return (
    <footer className={`rhc-footer ${className}`.trim()} {...props}>
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: `repeat(auto-fit, minmax(180px, 1fr))`,
          gap: "var(--rhc-space-8)",
        }}
      >
        {columns.map((col) => (
          <div key={col.heading}>
            <p
              style={{
                fontWeight: 700,
                fontSize: "var(--rhc-text-sm)",
                marginBottom: "var(--rhc-space-3)",
                letterSpacing: "var(--rhc-tracking-caps)",
                textTransform: "uppercase",
              }}
            >
              {col.heading}
            </p>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "var(--rhc-space-2)",
              }}
            >
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} style={{ fontSize: "var(--rhc-text-sm)" }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {copyright && (
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            marginTop: "var(--rhc-space-8)",
            paddingTop: "var(--rhc-space-4)",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            fontSize: "var(--rhc-text-xs)",
            opacity: 0.8,
          }}
        >
          {copyright}
        </div>
      )}
    </footer>
  );
}

/* ===== Page wrapper ===== */
export function Page({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="rhc-theme utrecht-page" {...props}>
      {children}
    </div>
  );
}
