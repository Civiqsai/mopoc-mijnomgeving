import {
  Mail,
  Inbox,
  User,
  Euro,
  Briefcase,
  Heart,
  Home,
  Car,
  GraduationCap,
  Settings,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import { BadgeCounter, Separator } from "./nlds";

interface LeftNavProps {
  onNavigate?: () => void;
}

interface NavItem {
  id: string;
  path: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const GROUP_1: NavItem[] = [
  {
    id: "berichtenbox",
    path: "/berichtenbox",
    label: "Berichtenbox",
    icon: <Mail className="w-5 h-5" />,
    badge: 3,
  },
  {
    id: "mijnzaken",
    path: "/mijnzaken",
    label: "MijnZaken",
    icon: <Inbox className="w-5 h-5" />,
    badge: 2,
  },
];

const GROUP_2: NavItem[] = [
  {
    id: "identiteit",
    path: "/identiteit",
    label: "Identiteit",
    icon: <User className="w-5 h-5" />,
  },
  {
    id: "financien",
    path: "/financien",
    label: "Financiën",
    icon: <Euro className="w-5 h-5" />,
  },
  {
    id: "werk",
    path: "/werk",
    label: "Werk",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: "gezondheid",
    path: "/gezondheid",
    label: "Gezondheid",
    icon: <Heart className="w-5 h-5" />,
  },
  {
    id: "wonen",
    path: "/wonen",
    label: "Wonen",
    icon: <Home className="w-5 h-5" />,
  },
  {
    id: "vervoer",
    path: "/vervoer",
    label: "Vervoer",
    icon: <Car className="w-5 h-5" />,
  },
  {
    id: "onderwijs",
    path: "/onderwijs",
    label: "Onderwijs",
    icon: <GraduationCap className="w-5 h-5" />,
  },
];

const GROUP_3: NavItem[] = [
  {
    id: "instellingen",
    path: "/instellingen",
    label: "Instellingen",
    icon: <Settings className="w-5 h-5" />,
  },
];

export function LeftNav({ onNavigate }: LeftNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleClick = (path: string) => {
    navigate(path);
    onNavigate?.();
  };

  const renderGroup = (items: NavItem[]) => (
    <ul
      className="rhc-side-nav__list"
      role="list"
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      {items.map((item) => {
        const active = isActive(item.path);
        return (
          <li key={item.id} role="listitem">
            <button
              className={`rhc-side-nav__link${active ? " rhc-side-nav__link--active" : ""}`}
              onClick={() => handleClick(item.path)}
              aria-current={active ? "page" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--rhc-space-3)",
                width: "100%",
                padding: "var(--rhc-space-2) 0",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: active
                  ? "var(--color-text-brand)"
                  : "var(--color-text-link)",
                fontFamily: "var(--rhc-font-sans)",
                fontSize: "var(--rhc-text-base)",
                textDecoration: "none",
                textAlign: "left",
                minHeight: 44,
                fontWeight: active ? 700 : 400,
              }}
            >
              <span style={{ display: "flex", flexShrink: 0 }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <BadgeCounter value={item.badge} variant="info" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside
      className="rhc-side-nav"
      style={{
        padding: "var(--rhc-space-6) var(--rhc-space-4)",
      }}
    >
      {renderGroup(GROUP_1)}
      <Separator style={{ margin: "var(--rhc-space-3) 0", opacity: 0 }} />
      {renderGroup(GROUP_2)}
      <Separator style={{ margin: "var(--rhc-space-3) 0", opacity: 0 }} />
      {renderGroup(GROUP_3)}
    </aside>
  );
}
